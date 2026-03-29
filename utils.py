import pygame
import os
from settings import *

# ---------- GRID  -----

def draw_grid(screen):
    for x in range(0, WIDTH, CELL):
        pygame.draw.line(screen, (45,45,45), (x,0), (x,HEIGHT), 1)
    for y in range(0, HEIGHT, CELL):
        pygame.draw.line(screen, (45,45,45), (0,y), (WIDTH,y), 1)


# --- GRADIENT BACKGROUND ----

def draw_background(screen):
    for y in range(HEIGHT):
        c = 20 + int(20 * (y / HEIGHT))
        pygame.draw.line(screen, (c,c,c), (0,y), (WIDTH,y))


# ------  HUD PANEL -------

def draw_panel(screen, rect):
    s = pygame.Surface((rect[2], rect[3]), pygame.SRCALPHA)
    s.fill((0,0,0,20))
    screen.blit(s, (rect[0], rect[1]))


# ------- TEXT -----

def draw_text(txt, font, color, x, y, center=False, surface=None):
    if surface is None:
        raise ValueError("Musisz podać surface, np. screen")

    surf = font.render(txt, True, color)
    rect = surf.get_rect()

    if center:
        rect.center = (x,y)
    else:
        rect.topleft = (x,y)

    surface.blit(surf, rect)


# ----- HIGHSCORE -----

def load_highscore():
    if not os.path.exists(HIGHSCORE_FILE):
        return 0
    try:
        return int(open(HIGHSCORE_FILE).read())
    except:
        return 0


def save_highscore(score):
    with open(HIGHSCORE_FILE, "w") as f:
        f.write(str(score))
