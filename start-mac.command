#!/bin/bash
# روی مک: دوبار کلیک کنید تا سایت در مرورگر باز شود
cd "$(dirname "$0")"
if command -v python3 >/dev/null 2>&1; then
  (sleep 1 && open "http://localhost:8000") &
  echo "سایت روی http://localhost:8000 اجرا شد. برای خاموش کردن Ctrl+C بزنید."
  python3 -m http.server 8000
else
  open index.html
fi
