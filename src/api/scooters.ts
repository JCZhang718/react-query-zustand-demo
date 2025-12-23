export type Scooter = {
  id: string;
  model: string;
  battery: number;
  available: boolean;
};

let DB: Scooter[] = [
  { id: '1', model: 'Concept Reply Test', battery: 80, available: true },
  { id: '2', model: 'Ninebot Max', battery: 40, available: true },
  { id: '3', model: 'Model 3', battery: 50, available: true },
];

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function fetchScooters() {
  await delay(400);
  return structuredClone(DB);
}

export async function rentScooter(id: string) {
  await delay(300);
  DB = DB.map((s) => (s.id === id ? { ...s, available: false } : s));
  return { scooterId: id };
}

export async function returnScooter(id: string) {
  await delay(300);
  DB = DB.map((s) => (s.id === id ? { ...s, available: true } : s));
}

// 🔋 simulate battery drain
setInterval(() => {
  DB = DB.map((s) => ({
    ...s,
    battery: Math.max(0, s.battery - (s.available ? 1 : 2)),
  }));
}, 5000);
