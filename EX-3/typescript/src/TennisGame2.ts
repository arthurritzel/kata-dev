
import { TennisGame } from './TennisGame';

// State interface
interface ScoreState {
  getScore(game: TennisGame2): string;
}

// Utilitário para converter pontos em texto
const pointText = ['Love', 'Fifteen', 'Thirty', 'Forty'];

// Estado para empates abaixo de 40
class AllState implements ScoreState {
  getScore(game: TennisGame2): string {
    return `${pointText[game.P1point]}-All`;
  }
}

// Estado para Deuce
class DeuceState implements ScoreState {
  getScore(_: TennisGame2): string {
    return 'Deuce';
  }
}

// Estado para vantagem
class AdvantageState implements ScoreState {
  getScore(game: TennisGame2): string {
    return `Advantage ${game.P1point > game.P2point ? 'player1' : 'player2'}`;
  }
}

// Estado para vitória
class WinState implements ScoreState {
  getScore(game: TennisGame2): string {
    return `Win for ${game.P1point > game.P2point ? 'player1' : 'player2'}`;
  }
}

// Estado para placares normais
class NormalState implements ScoreState {
  getScore(game: TennisGame2): string {
    return `${pointText[game.P1point]}-${pointText[game.P2point]}`;
  }
}

export class TennisGame2 implements TennisGame {
  P1point = 0;
  P2point = 0;
  private player1Name: string;
  private player2Name: string;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
  }

  getScore(): string {
    return this.getState().getScore(this);
  }

  private getState(): ScoreState {
    if (this.isWin()) return new WinState();
    if (this.isAdvantage()) return new AdvantageState();
    if (this.isDeuce()) return new DeuceState();
    if (this.isAll()) return new AllState();
    return new NormalState();
  }

  private isAll(): boolean {
    return this.P1point === this.P2point && this.P1point < 3;
  }

  private isDeuce(): boolean {
    return this.P1point === this.P2point && this.P1point >= 3;
  }

  private isAdvantage(): boolean {
    return this.P1point >= 3 && this.P2point >= 3 && Math.abs(this.P1point - this.P2point) === 1;
  }

  private isWin(): boolean {
    return (this.P1point >= 4 || this.P2point >= 4) && Math.abs(this.P1point - this.P2point) >= 2;
  }

  SetP1Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P1Score();
    }
  }

  SetP2Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P2Score();
    }
  }

  P1Score(): void {
    this.P1point++;
  }

  P2Score(): void {
    this.P2point++;
  }

  wonPoint(player: string): void {
    if (player === 'player1') this.P1Score();
    else this.P2Score();
  }
}
