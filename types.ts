// A single chat message. `sender` tells the UI which side of the screen it belongs on.
export type Message = {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  createdAt: number;
};
