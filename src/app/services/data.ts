import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataModelService {
  private userData = new BehaviorSubject<any>(
    JSON.parse(localStorage.getItem('user') || 'null')
  );

  currentUser = this.userData.asObservable();

  setUser(data: any) {
    // เก็บ persist ใน localStorage
    localStorage.setItem('user', JSON.stringify(data));
    this.userData.next(data);
  }

  clearUser() {
    localStorage.removeItem('user');
    this.userData.next(null);
  }

}
