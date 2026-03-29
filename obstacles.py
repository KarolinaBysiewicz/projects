import pygame
import random
from settings import *

def generate_obstacles(count, snake_body, food_pos):

    obstacles = set()

    while len(obstacles) < count:
        p = (random.randint(0, GRID_W-1),
             random.randint(0, GRID_H-1))

        if p not in snake_body and p != food_pos:
            obstacles.add(p)

    return obstacles


def draw_obstacles(screen, obstacles):

    for x,y in obstacles:
        r = pygame.Rect(x*CELL, y*CELL, CELL, CELL)

        pygame.draw.rect(screen, (110,110,110), r)
        pygame.draw.rect(screen, (160,160,160), (r.x, r.y, CELL, 4))
        pygame.draw.rect(screen, (70,70,70), (r.x, r.bottom-4, CELL, 4))
