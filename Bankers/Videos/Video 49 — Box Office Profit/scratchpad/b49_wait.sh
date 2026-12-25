# wait for a log to say it wrote frame N or that node died:  b49_wait.sh log frame [secs]
for i in $(seq 1 $(( ${3:-110} / 3 ))); do grep -q "f$2.png" $1 && { echo done; exit 0; }; grep -q "Node.js v" $1 && { echo died; exit 1; }; sleep 3; done; echo waiting; grep wrote $1 | tail -2
