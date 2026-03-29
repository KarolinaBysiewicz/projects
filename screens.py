import pygame
from settings import BG_COLOR
from utils import draw_text

# -------- START SCREEN (MENU) -------

def start_screen(screen, font_big, font_small, highscore):

    W = screen.get_width()
    H = screen.get_height()

    while True:
        screen.fill(BG_COLOR)

        # ------ TYTUŁ -------

        draw_text("SNAKE", font_big, (220,220,60),
                  W//2, 100, center=True, surface=screen)

        # ---------- OPIS GRY -------

        draw_text("Zbieraj jedzenie i rośnij.",
                  font_small, (210,210,210),
                  W//2, 180, center=True, surface=screen)

        draw_text("Każde 50 punktów = wyższy poziom.",
                  font_small, (210,210,210),
                  W//2, 210, center=True, surface=screen)

        draw_text("Wyższy poziom → szybszy wąż + więcej przeszkód.",
                  font_small, (210,210,210),
                  W//2, 240, center=True, surface=screen)

        draw_text("Unikaj ścian, siebie i bloków.",
                  font_small, (210,210,210),
                  W//2, 270, center=True, surface=screen)

        # ------ STEROWANIE -------

        draw_text("STEROWANIE",
                  font_small, (255,200,120),
                  W//2, 330, center=True, surface=screen)

        draw_text("Strzałki — ruch",
                  font_small, (200,200,200),
                  W//2, 360, center=True, surface=screen)

        draw_text("R — restart po przegranej",
                  font_small, (200,200,200),
                  W//2, 385, center=True, surface=screen)

        draw_text("M — powrót do menu",
                  font_small, (200,200,200),
                  W//2, 410, center=True, surface=screen)

        # ----- REKORD -------

        draw_text(f"Rekord: {highscore}",
                  font_small, (255,180,60),
                  W//2, 460, center=True, surface=screen)

        # ------- OPCJE -------

        draw_text("ENTER — start gry",
                  font_small, (220,220,220),
                  W//2, 510, center=True, surface=screen)

        draw_text("ESC — wyjście",
                  font_small, (180,180,180),
                  W//2, 540, center=True, surface=screen)

        pygame.display.flip()

        # ------ INPUT -------

        for e in pygame.event.get():

            if e.type == pygame.QUIT:
                pygame.quit()
                exit()

            if e.type == pygame.KEYDOWN:

                if e.key == pygame.K_RETURN:
                    return

                if e.key == pygame.K_ESCAPE:
                    pygame.quit()
                    exit()


# ------------- GAME OVER SCREEN -----------

def game_over_screen(screen, font_big, font_small, score, highscore):

    W = screen.get_width()

    while True:
        screen.fill(BG_COLOR)

        draw_text("GAME OVER",
                  font_big, (220,80,80),
                  W//2, 150, center=True, surface=screen)

        draw_text(f"Wynik: {score}",
                  font_small, (220,220,220),
                  W//2, 240, center=True, surface=screen)

        draw_text(f"Rekord: {highscore}",
                  font_small, (255,180,60),
                  W//2, 280, center=True, surface=screen)

        draw_text("R — restart",
                  font_small, (220,220,220),
                  W//2, 340, center=True, surface=screen)

        draw_text("M — menu",
                  font_small, (220,220,220),
                  W//2, 370, center=True, surface=screen)

        draw_text("ESC — wyjście",
                  font_small, (180,180,180),
                  W//2, 420, center=True, surface=screen)

        pygame.display.flip()

        for e in pygame.event.get():

            if e.type == pygame.QUIT:
                pygame.quit()
                exit()

            if e.type == pygame.KEYDOWN:

                if e.key == pygame.K_r:
                    return "restart"

                if e.key == pygame.K_m:
                    return "menu"

                if e.key == pygame.K_ESCAPE:
                    pygame.quit()
                    exit()
