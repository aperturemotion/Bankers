# bash scratchpad/f50_st.sh <outdir> <scale> <frames…>
cd /home/user/m49/F; d=$1; sc=$2; shift 2; mkdir -p $d; STILL_OUT=$d PORT_STILL=6186 bash /dev/shm/m49/stq.sh --scale $sc "$@" > $d.log 2>&1; grep -E "Error|FAIL|wrote" $d.log | cut -c1-200 | sort | uniq -c | head -20
