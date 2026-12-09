"""Print the phone preview URLs for a running local server on macOS."""

import argparse
import ipaddress
import re
import subprocess
from urllib.parse import urlsplit


def command(*args):
    return subprocess.run(args, capture_output=True, text=True).stdout


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("url", help="맥에서 확인한 로컬 미리보기 주소")
parser.add_argument("--interface", help="사용할 Wi-Fi 인터페이스 (예: en1)")
args = parser.parse_args()
url = urlsplit(args.url)
if url.scheme != "http" or not url.hostname or url.username or url.password:
    parser.error("http로 시작하는 로컬 미리보기 주소를 입력하세요.")
try:
    port = url.port or 80
except ValueError:
    parser.error("서버 포트를 확인하세요.")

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
        addresses.extend(re.findall(r"^\s+inet ([\d.]+) ", block, re.MULTILINE))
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

listeners = command("lsof", "-nP", "-a", f"-i4TCP:{port}", "-sTCP:LISTEN", "-Fn").splitlines()
if f"n*:{port}" not in listeners and f"n{address}:{port}" not in listeners:
    parser.error(f"{port} 포트에 LAN 접속을 받는 서버가 없어요.")

phone_url = url._replace(netloc=f"{address}:{port}")
print(phone_url.geturl())
if phone_url.fragment.startswith("guide/trip/"):
    print(phone_url._replace(fragment="guide").geturl())
