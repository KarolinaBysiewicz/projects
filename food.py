import pygame
import random
from settings import *

class Food:

    def __init__(self):
        self.pos = (0,0)
        self.anim = 0

    def respawn(self, blocked):
        while True:
            p = (random.randint(0, GRID_W-1),
                 random.randint(0, GRID_H-1))
            if p not in blocked:
                self.pos = p
                return

    def draw(self, screen):
        self.anim += 0.15
        pulse = int(3 * abs(pygame.math.Vector2(1,0).rotate(self.anim*50).x))

        x,y = self.pos
        cx = x*CELL + CELL//2
        cy = y*CELL + CELL//2

        pygame.draw.circle(screen, (255,90,90), (cx,cy), CELL//2-3+pulse)
        pygame.draw.circle(screen, (255,160,160), (cx,cy), CELL//4)
