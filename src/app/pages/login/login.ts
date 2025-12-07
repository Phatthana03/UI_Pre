import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthServices } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DataModelService } from '../../services/data';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {

  username: string = '';
  password: string = '';

  constructor(
    private auth: AuthServices,
    private router: Router,
    private data: DataModelService
  ) { }

  Show_Password: boolean = false;

  togglePassword() {
    this.Show_Password = !this.Show_Password;
  }

  login() {
    const payload = {
      username: this.username,
      password: this.password
    };

    this.auth.login(payload).subscribe({
      next: res => {
        // console.log("Response : ", res);


        this.data.setUser(res);

        if (res.toekn) {
          localStorage.setItem("token", res.toekn);
        }

        this.router.navigate(['/home']);
      },
      error: () => alert("เข้าสู่ระบบไม่สำเร็จ")
    });

  }

  go() {
    this.router.navigate(['/preregitor']);
  }
}
