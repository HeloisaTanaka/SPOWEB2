#Heloisa Lorencini Tanaka
#Thiago Pereira Arine

""" 
O que o código faz: Um jogo de pedra, papel ou tesoura contra o computador.

Quais são os problemas encontrados: 
    Nomes não intuitivos de variáveis --> sC, sP, jogadaP, jogada;
    Há muitos if-else;
    Não possui resultado de empate final;
    Jogadas representadas por 0, 1, 2.

Por que ele é considerado ruim:
    Nomes não explicativos nas variáveis;
    Multiplas verificações desnecessárias, código repetido / baixa modularização;
    Erro lógico de não haver empate final;
    Ausência de comentários
"""

import random

jogadas = [0, 1, 2]
sP = 0
sC = 0

print('O jogo da vez é pedra, papel e tesoura')
print('A competição será entre você e o computado, numa melhor de 5')
print('Que comece o jogo!\n')

for i in range (5):
    jogada = jogadas[random.randint(0, 2)]
    jogadaP = input('Digite sua jogada: ').lower()
    if jogadaP == 0:
        if jogada == 0:
            print('Jogada do computador:', jogada)
            print('Empate')
        elif jogada == 1:
            print('Jogada do computador:', jogada)
            print('Derrota')
            sC += 1
        else:
            print('Jogada do computador:', jogada)
            print('Vitória')
            sP += 1
    elif jogadaP == 1:
        if jogada == 1:
            print('Jogada do computador:', jogada)
            print('Empate')
        elif jogada == 2:
            print('Jogada do computador:', jogada)
            print('Derrota')
            sC += 1
        else:
            print('Jogada do computador:', jogada)
            print('Vitória')
            sP += 1
    elif jogadaP == 2:
        if jogada == 2:
            print('Jogada do computador:', jogada)
            print('Empate')
        elif jogada == 0:
            print('Jogada do computador:', jogada)
            print('Derrota')
            sC += 1
        else:
            print('Jogada do computador:', jogada)
            print('Vitória')
            sP += 1
    else:
        print('Jogada inválida')

if sP > sC:
    print('Parabéns, você venceu!')
    print('Sua pontuação:', sP)
    print('Pontuação do oponente:', sC)
else:
    print('Poxa, você perdeu')
    print('Sua pontuação:', sP)
    print('Pontuação do oponente:', sC)

