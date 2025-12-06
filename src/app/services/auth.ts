import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {

  private base_Url = 'https://localhost:44345/'

  constructor(private http: HttpClient, private https: HttpClient) {}

  login(data: any): Observable<any>{
    return this.http.post(`${this.base_Url}Pregitor/login`, data)
  }

  regitor(data:  any): Observable<any>{

    return this.http.post(`${this.base_Url}Pregitor/Preregitor`, data)
  }

}
