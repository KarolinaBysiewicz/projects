import pygame
from settings import *
from snake import Snake
from food import Food
from utils import draw_panel
from utils import draw_grid, load_highscore, save_highscore, draw_text
from screens import start_screen, game_over_screen
from obstacles import generate_obstacles, draw_obstacles

pygame.init()
pygame.mixer.init()

screen = pygame.display.set_mode((WIDTH, HEIGHT))

try:
    eat_sound = pygame.mixer.Sound("eat.mp3")
    eat_sound.set_volume(0.15)
except:
    eat_sound = None

try:
    pygame.mixer.music.load("music.mp3") 
    pygame.mixer.music.set_volume(0.4)
    pygame.mixer.music.play(-1)  
except:
    print("Brak pliku muzyki — pomijam")


pygame.display.set_caption("Snake")

clock = pygame.time.Clock()

font = pygame.font.SysFont("arial", 24)
font_big = pygame.font.SysFont("arial", 48)
font_small = pygame.font.SysFont("arial", 22)



# ------ RUN GAME --------------

def run_game():

    snake = Snake()
    obstacles = set()

    food = Food()
    food.respawn(snake.body)

    score = 0
    level = 1
    snake.set_speed_for_level(level)

    countdown = 3
    countdown_timer = 1.0

    while True:

        dt = clock.tick(FPS) / 1000

        for e in pygame.event.get():
            if e.type == pygame.QUIT:
                pygame.quit(); exit()

            if e.type == pygame.KEYDOWN:
                if e.key == pygame.K_UP: snake.set_direction((0,-1))
                if e.key == pygame.K_DOWN: snake.set_direction((0,1))
                if e.key == pygame.K_LEFT: snake.set_direction((-1,0))
                if e.key == pygame.K_RIGHT: snake.set_direction((1,0))

        # ------- COUNTDOWN --------

        if countdown > 0:
            countdown_timer -= dt
            if countdown_timer <= 0:
                countdown -= 1
                countdown_timer = 1.0

            screen.fill(BG_COLOR)
            draw_grid(screen)
            draw_obstacles(screen, obstacles)
            snake.draw(screen)
            food.draw(screen)

            if countdown > 0:
                draw_text(f"Start za {countdown}",
                          font_big, (255,200,0),
                          WIDTH//2, HEIGHT//2,
                          center=True, surface=screen)

            pygame.display.flip()
            continue

        # -------- MOVE -------

        moved = snake.update(dt)

        if moved:

            if snake.first_step:
                snake.first_step = False
            else:
                if snake.hits_wall() or snake.hits_self() or snake.hits_obstacle(obstacles):
                    return score

            if snake.body[0] == food.pos:
                if eat_sound:
                    eat_sound.play(maxtime=1000)
                snake.grow()
                score += 10
                food.respawn(snake.body + list(obstacles))

                new_level = score // POINTS_PER_LEVEL + 1
                if new_level > level:
                    level = new_level
                    snake.set_speed_for_level(level)
                    obstacles |= generate_obstacles(level, snake.body, food.pos)

        # ------- DRAW ---------

        screen.fill(BG_COLOR)
        draw_grid(screen)
        draw_obstacles(screen, obstacles)

        snake.draw(screen)
        food.draw(screen)

        draw_panel(screen, (5,5,170,60))

        draw_text(f"Punkty: {score}", font, (230,230,230),
          15, 12, surface=screen)

        draw_text(f"Poziom: {level}", font, (230,230,230),
          15, 34, surface=screen)

        pygame.display.flip()


# ------- PROGRAM LOOP --------

while True:

    high = load_highscore()

    # ----- MENU ------
    start_screen(screen, font_big, font_small, high)

    while True:

        score = run_game()

        if score > high:
            high = score
            save_highscore(score)

        action = game_over_screen(
            screen,
            font_big,
            font_small,
            score,
            high
        )

        if action == "restart":
            continue

        if action == "menu":
            break
