import { mockUsers } from "./mockData";

export function authenticate(matric: string, password: string) {
  return mockUsers.find(
    u => u.matric === matric && u.password === password
  );
}
