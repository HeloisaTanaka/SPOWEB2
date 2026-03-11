#Heloisa Lorencini Tanaka
#Thiago Pereira Arine

"""
O código é considerado bom porque: 

Nomes claros de variáveis: moves, score_player, score_computer, player_move, computer_move, etc
Funções bem organizadas: nomes intuitivos
Código reutilizável: bem modularizado
Legibilidade: segue sequência lógica e possui comentários explicativos 
Separação de responsabilidades: multiplas funções com objetivos diferentes: verificação de empates, quem venceu, validação da jogada e resultado final da partida.



O que foi melhorado?
    1. Nome das variáveis:
        sP = score_player
        sC = score_computer
        jogadas = moves
        jogada = computer_move
        jogadaP = player_move
    2. Criação de funções = separação de responsabilidades:
        is_draw: verifica se deu empate
        player_winner: verifica se o player venceu
        valid_move: verifica se a entrada do usuário é válida
        total_score: exibe o resultado final da partida
    3. Lógica de empate final ( antes o player recebia mensagem de derrota caso o jogo empatasse)

"""

import random

moves = {"pedra": "tesoura", 
         "tesoura": "papel", 
         "papel": "pedra"}

score_player = 0
score_computer = 0

print('O jogo da vez é pedra, papel ou tesoura')
print('A competição será entre você e o computado, numa melhor de 5')
print('Que comece o jogo!\n')

def is_draw(player, computer):
    if player == computer:
        print('Jogada do computador:', computer_move)
        print('Empate')
        return True
    
def player_winner(player, computer):
    for move in moves.keys():
        if player == move:
            if computer == moves[move]:
                print('Jogada do computador:', computer_move)
                print('Vitória')
                return True
            else:
                print('Jogada do computador:', computer_move)
                print('Derrota')
                return False
            
def valid_move(player):
    if player in moves.keys:
        return True
    
def total_score():
    print('Sua pontuação:', score_player)
    print('Pontuação do oponente:', score_computer)
    if score_player > score_computer:
        print('Poxa, você perdeu')
    elif score_player < score_computer:
        print('Poxa, você perdeu')
    else:
        print("EMPATE")

for i in range (5):
    computer_move = random.choice(list(moves.keys()))
    player_move = input('Digite sua jogada: ').lower()

    if not is_draw(player_move, computer_move):  
        if player_winner(player_move, computer_move):
            score_player += 1
        else:
            score_computer += 1   
    if not valid_move:
        print("Jogada Inválida")

total_score()



