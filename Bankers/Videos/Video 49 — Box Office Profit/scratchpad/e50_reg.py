# V49 builder E — takes the maker's names, stickers and amounts off the CC0 cash register's colour map (public/m50/CashRegister_01), in place; run once
from PIL import Image, ImageDraw
P = "public/m50/CashRegister_01/textures/CashRegister_01_diff_1k.jpg"; a = Image.open(P).convert("RGB"); d = ImageDraw.Draw(a)
for box, col in (((778, 434, 803, 532), (50, 50, 50)), ((173, 488, 298, 550), (58, 56, 56)), ((903, 318, 944, 388), (150, 168, 156)), ((364, 222, 522, 254), (46, 46, 46)), ((192, 338, 238, 381), (52, 44, 44)), ((776, 172, 858, 230), (206, 196, 192)), ((858, 566, 916, 604), (206, 196, 192))): d.rectangle(box, fill=col)
a.save(P, quality=90)
