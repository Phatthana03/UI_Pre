import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthServices } from '../../services/auth';
import { DataModelService } from '../../services/data';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-preregitor',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './preregitor.html',
  styleUrl: './preregitor.css',
})
export class PreregitorComponent {

  username: string = '';
  password: string = '';
  confirm: string = '';

  constructor(
    private service: AuthServices,
    private router: Router,
    private data: DataModelService
  ) { }

  Show_Password: boolean = false;

  togglePassword() {
    this.Show_Password = !this.Show_Password;
  }

  preregitor() {
    if (this.password !== this.confirm) {
    alert("รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน");
    return;
  }

    const payload = {
      username: this.username,
      password: this.password,
      confirm_password: this.confirm,
    };

    this.service.regitor(payload).subscribe({
      next: res => {
        
        this.data.setUser(res);

        if (res.status === "Success") {
          localStorage.setItem("token", res.toekn);
          alert("ลงทะเบียนสำเร็จ");
          this.router.navigate(['/login']);
        }
        else{
          alert(res.message);
        }
        
      },
      error: err => console.error(err)
    });

  }

}
