import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: string | null = null;
  

  logout(): void {
    
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  getUser(): string | null {
    return this.currentUser;
  }
}
