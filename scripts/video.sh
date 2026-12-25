#!/bin/sh
# sh scripts/video.sh <tegak|lebar> : film Rawitara -> streaming HLS bertingkat di public/video/rawitara-1/ (beberapa menit)
# Kenapa HLS, bukan satu MP4: Cloudflare Pages tidak melayani permintaan Range (dibutuhkan iPhone) dan membatasi 25 MiB per file.
# Kalau filmnya berganti, naikkan nomor foldernya di sini dan di src/components/KaryaUtama.tsx, karena potongannya disimpan browser setahun.
cd "$(dirname "$0")/.." || exit 1
D=../atazilabs-video/demo-rawitara; O=public/video/rawitara-1/$1
C="setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709"; S="flags=lanczos+accurate_rnd"
case $1 in
  lebar) M=rebah; F="[0:v]$C,split=4[a][b][c][d];[a]scale=1920:1080:$S[v0];[b]scale=1280:720:$S[v1];[c]scale=2560:1440:$S[v2];[d]null[v3]"; N="0 1 2 3";;
  tegak) M=tegak; F="[0:v]$C,split=3[a][b][c];[a]scale=1080:1920:$S[v0];[b]scale=720:1280:$S[v1];[c]scale=1440:2560:$S[v2]"; N="0 1 2";;
  *) echo "pakai: tegak atau lebar" >&2; exit 1;;
esac
mkdir -p "$O"; set --; P=""
for i in $N; do
  case $i in 0) q="20 7M 1080p";; 1) q="22 2500k 720p";; 2) q="20 11M 1440p";; 3) q="20 22M 2160p";; esac
  # shellcheck disable=SC2086
  set -- "$@" $(echo $q | { read c m n; echo "-crf:v:$i $c -maxrate:v:$i $m -bufsize:v:$i $m"; })
  P="$P v:$i,a:$i,name:${q##* }"; X="$X -map [v$i] -map 1:a"
done
# shellcheck disable=SC2086
ffmpeg -v error -y -i $D/render/$M.mp4 -i $D/audio/jadi/mix.wav -filter_complex "$F" $X \
  -c:v libx264 -preset medium -profile:v high -pix_fmt yuv420p -x264-params aq-mode=3 -g 240 -keyint_min 240 -sc_threshold 0 "$@" \
  -c:a aac -b:a 192k -t 40 -f hls -hls_time 4 -hls_playlist_type vod -hls_segment_type fmp4 -hls_flags independent_segments \
  -hls_fmp4_init_filename awal-%v.mp4 -hls_segment_filename "$O/%v/%02d.m4s" -master_pl_name film.m3u8 -var_stream_map "${P# }" "$O/%v/daftar.m3u8" || exit 1
cat "$O/film.m3u8"; du -sh "$O"/*
