#!/usr/bin/env bash
# Run from inside the images folder:  bash download-images.sh
base="https://images.unsplash.com/photo-"
dl() { echo "Downloading $1 ..."; curl -fL -s -o "$1" "${base}$2"; }
dl hero.jpg      "1547592180-85f173990554?auto=format&fit=crop&w=1800&q=85"
dl about.jpg     "1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85"
dl offer.jpg     "1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85"
dl gallery-1.jpg "1544025162-d76694265947?auto=format&fit=crop&w=700&q=80"
dl gallery-2.jpg "1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"
dl gallery-3.jpg "1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80"
dl gallery-4.jpg "1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80"
dl gallery-5.jpg "1547592180-86f9f6e6f3c3?auto=format&fit=crop&w=700&q=80"
dl gallery-6.jpg "1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80"
echo "Done."
