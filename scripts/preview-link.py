"""Print the phone preview URLs for a running local server on macOS."""

import argparse
import ipaddress
import re
import subprocess
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit


def command(*args):
    return subprocess.run(args, capture_output=True, text=True).stdout


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("url", help="맥에서 확인한 로컬 미리보기 주소")
parser.add_argument("--interface", help="사용할 Wi-Fi 인터페이스 (예: en1)")
parser.add_argument("--shared", action="store_true", help="기기 연결용 공유 링크 생성")
args = parser.parse_args()
url = urlsplit(args.url)
if url.scheme != "http" or not url.hostname or url.username or url.password:
    parser.error("http로 시작하는 로컬 미리보기 주소를 입력하세요.")
try:
    port = url.port or 80
except ValueError:
    parser.error("서버 포트를 확인하세요.")
if port != 8767:
    parser.error("통합 미리보기는 8767번 포트만 사용해요. 공유 서버 주소를 입력하세요.")

interface = args.interface
if not interface:
    wifi = re.search(r"Hardware Port: (?:Wi-Fi|AirPort)\nDevice: (en\d+)",
                     command("networksetup", "-listallhardwareports"))
    if wifi:
        interface = wifi.group(1)

addresses = []
for block in re.split(r"\n(?=\S)", command("ifconfig", "-a")):
    name = block.partition(":")[0]
    if not re.fullmatch(r"en\d+", name) or (interface and name != interface):
        continue
    if "status: active" in block:
        addresses.extend(
            candidate for candidate in re.findall(r"^\s+inet ([\d.]+) ", block, re.MULTILINE)
            if not ipaddress.ip_address(candidate).is_link_local
        )
if len(addresses) != 1:
    parser.error("활성 LAN 주소를 하나로 확인할 수 없어요. Wi-Fi를 확인하거나 --interface를 지정하세요.")
address = addresses[0]
if url.hostname not in ("localhost", "0.0.0.0", "::1", address):
    try:
        local_host = ipaddress.ip_address(url.hostname).is_loopback
    except ValueError:
        local_host = False
    if not local_host:
        parser.error("현재 맥에서 열어 본 로컬 주소를 입력하세요.")

def lan_listener(port):
    listeners = command("lsof", "-nP", "-a", f"-i4TCP:{port}", "-sTCP:LISTEN", "-Fn").splitlines()
    return f"n*:{port}" in listeners or f"n{address}:{port}" in listeners


if not lan_listener(port):
    parser.error(f"{port} 포트에 LAN 접속을 받는 서버가 없어요.")

phone_url = url._replace(netloc=f"{address}:{port}")
def preview_url(fragment):
    result = phone_url
    if access_code:
        params = [(k, v) for k, v in parse_qsl(result.query, keep_blank_values=True) if k != "shared"]
        result = result._replace(query=urlencode([*params, ("shared", access_code)]))
        fragment = re.sub(r"[?&]sharedPreview=[A-Za-z0-9_-]+$", "", fragment)
    return result._replace(fragment=fragment).geturl()


access_code = None
database = Path(__file__).resolve().parents[1] / ".preview/state.sqlite3"
if args.shared or (port == 8767 and database.exists()):
    from shared_preview import initialize
    access_code = initialize(database)

print(preview_url(phone_url.fragment))
if phone_url.fragment.startswith("guide/trip/"):
    print(preview_url("guide"))
