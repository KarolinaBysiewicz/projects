import pygame
from settings import *

class Snake:
    def __init__(self):
        start = (GRID_W // 2, GRID_H // 2)
        self.body = [start]
        self.prev_body = list(self.body)
        self.direction = (1, 0)
        self.grow_pending = 0
        self.move_timer = 0
        self.move_time = BASE_MOVE_TIME
        self.first_step = True  

    def set_speed_for_level(self, level):
        self.move_time = max(
            MIN_MOVE_TIME,
            BASE_MOVE_TIME - level * LEVEL_SPEED_STEP
        )

    def set_direction(self, d):
        if (d[0]*-1, d[1]*-1) != self.direction:
            self.direction = d

    def step_grid(self):
        self.prev_body = list(self.body)
        head = self.body[0]
        new_head = (head[0] + self.direction[0],
                    head[1] + self.direction[1])
        self.body.insert(0, new_head)
        if self.grow_pending > 0:
            self.grow_pending -= 1
        else:
            self.body.pop()

    def update(self, dt):
        self.move_timer += dt
        moved = False
        while self.move_timer >= self.move_time:
            self.move_timer -= self.move_time
            self.step_grid()
            moved = True
        return moved

    def grow(self):
        self.grow_pending += 1

    def hits_self(self):
        return self.body[0] in self.body[1:]

    def hits_wall(self):
        x, y = self.body[0]
        return x < 0 or x >= GRID_W or y < 0 or y >= GRID_H

    def hits_obstacle(self, obstacles):
        return self.body[0] in obstacles

    # --- DRAW --------
    def draw(self, screen):
        t = self.move_timer / self.move_time if self.move_time else 1
        interp = []
        for i in range(len(self.body)):
            if i < len(self.prev_body):
                x0, y0 = self.prev_body[i]
            else:
                x0, y0 = self.body[i]
            x1, y1 = self.body[i]
            x = x0 + (x1 - x0) * t
            y = y0 + (y1 - y0) * t
            interp.append((x, y))

        radius = CELL//2 - 3
        for i in range(len(interp)-1):
            x1, y1 = interp[i]
            x2, y2 = interp[i+1]
            p1 = (x1*CELL + CELL/2, y1*CELL + CELL/2)
            p2 = (x2*CELL + CELL/2, y2*CELL + CELL/2)
            pygame.draw.line(screen, SNAKE_COLOR, p1, p2, radius*2)

        for i, (x, y) in enumerate(interp):
            cx = int(x*CELL + CELL/2)
            cy = int(y*CELL + CELL/2)
            color = HEAD_COLOR if i == 0 else SNAKE_COLOR
            pygame.draw.circle(screen, color, (cx, cy), radius)
            if i == 0:
                self.draw_eyes(screen, cx, cy)

    def draw_eyes(self, screen, cx, cy):
        dx, dy = self.direction
        off = 5
        r = 3
        if dx == 1:
            eyes = [(cx+off, cy-off), (cx+off, cy+off)]
        elif dx == -1:
            eyes = [(cx-off, cy-off), (cx-off, cy+off)]
        elif dy == 1:
            eyes = [(cx-off, cy+off), (cx+off, cy+off)]
        else:
            eyes = [(cx-off, cy-off), (cx+off, cy-off)]
        for ex, ey in eyes:
            pygame.draw.circle(screen, (255,255,255), (ex, ey), r)
            pygame.draw.circle(screen, (0,0,0), (ex, ey), r, 1)
