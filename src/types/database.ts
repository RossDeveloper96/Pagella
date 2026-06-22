export type Ruolo = 'Portiere' | 'Difensore' | 'Centrocampista' | 'Attaccante';
export type MemberRole = 'owner' | 'manager' | 'player';
export type MatchStatus = 'programmata' | 'in_corso' | 'finita';

export type Profile = {
  id: string;
  nome: string;
  nickname: string | null;
  ruolo: Ruolo | null;
  numero: number | null;
  eta: number | null;
  foto_url: string | null;
  created_at: string;
};

export type Group = {
  id: string;
  nome: string;
  created_by: string;
  created_at: string;
};

export type GroupMember = {
  group_id: string;
  player_id: string;
  role: MemberRole;
};

export type Match = {
  id: string;
  group_id: string;
  created_by: string;
  quando: string;
  luogo: string;
  formato: string;
  status: MatchStatus;
  score_a: number | null;
  score_b: number | null;
  created_at: string;
};

export type MatchPlayer = {
  match_id: string;
  player_id: string;
  squadra: 'A' | 'B' | null;
  confermato: boolean;
};

export type Vote = {
  id: string;
  match_id: string;
  voter_id: string;
  ratee_id: string;
  voto: number;
  commento: string | null;
  created_at: string;
};

export type ClassificaRow = {
  id: string;
  nome: string;
  nickname: string | null;
  ruolo: Ruolo | null;
  foto_url: string | null;
  media: number;
  partite: number;
};
