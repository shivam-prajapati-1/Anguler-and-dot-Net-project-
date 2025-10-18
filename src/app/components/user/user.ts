import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from './user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css']
})
export class UsersComponent {
  users: User[] = [];
  editingUser: User | null = null;

  id?: number;
  name: string = '';
  email: string = '';
  mobile: string = '';
  // password: string = '';

  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  modalImage: string | null = null;

  constructor(private userService: UserService) {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: res => this.users = res,
      error: err => console.error(err)
    });
  }

  submit() {
    const formData = new FormData();
    if (this.id !== undefined) formData.append('id', this.id.toString());
    formData.append('name', this.name);
    formData.append('email', this.email);
    formData.append('mobile', this.mobile);
    // formData.append('password', this.password || '');
    if (this.selectedFile) formData.append('image', this.selectedFile, this.selectedFile.name);

    if (this.editingUser) {
      this.userService.updateUser(formData).subscribe({
        next: () => { this.loadUsers(); this.resetForm(); },
        error: err => console.error(err)
      });
    } else {
      this.userService.addUser(formData).subscribe({
        next: () => { this.loadUsers(); this.resetForm(); },
        error: err => console.error(err)
      });
    }
  }

  edit(user: User) {
    this.editingUser = user;
    this.id = user.id;
    this.name = user.name || '';
    this.email = user.email || '';
    this.mobile = user.mobile || '';
    // this.password = user.password || '';
    this.previewUrl = user.image || null;
  }

  delete(userId: number) {
    this.userService.deleteUser(userId).subscribe({
      next: () => this.loadUsers(),
      error: err => console.error(err)
    });
  }

  resetForm() {
    this.editingUser = null;
    this.id = undefined;
    this.name = '';
    this.email = '';
    this.mobile = '';
    // this.password = '';
    this.selectedFile = null;
    this.previewUrl = null;
  }

  onFileSelected(event: any) {
    const file: File = event.target.files?.[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => this.previewUrl = reader.result;
      reader.readAsDataURL(file);
    }
  }

  openImageModal(image?: string) {
    this.modalImage = image || null;
  }

  closeModal() {
    this.modalImage = null;
  }

  imageUrl(fileName?: string): string {
    return fileName ? `/uploads/${fileName}` : '/assets/default-user.png';
  }
}
