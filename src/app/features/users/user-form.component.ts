import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from './user.service';
import { UserResponse, CreateUserCommand, UpdateUserCommand } from '../../core/models/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            {{ isEditMode() ? 'Modifier Utilisateur' : 'Créer Utilisateur' }}
          </h1>
          <p class="text-gray-600">
            {{ isEditMode() ? 'Mettez à jour les informations de lutilisateur' : 'Remplissez le formulaire pour créer un nouvel utilisateur' }}
          </p>
        </div>



        <form [formGroup]="userForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <!-- Personal Information Section -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
              <h2 class="text-xl font-semibold text-white flex items-center gap-2">
                Informations Personnelles
              </h2>
            </div>
            <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nom d'utilisateur *</label>
                <div class="relative">
                  <input
                    type="text"
                    formControlName="username"
                    placeholder="Entrez le nom d'utilisateur"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                  />
                  @if (userForm.get('username')?.invalid && userForm.get('username')?.touched) {
                    <span class="absolute right-3 top-3 text-red-500">!</span>
                  }
                </div>
                @if (userForm.get('username')?.invalid && userForm.get('username')?.touched) {
                  <p class="mt-1 text-sm text-red-600">Le nom d'utilisateur est requis</p>
                }
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nom complet *</label>
                <div class="relative">
                  <input
                    type="text"
                    formControlName="fullname"
                    placeholder="Entrez le nom complet"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                  />
                  @if (userForm.get('fullname')?.invalid && userForm.get('fullname')?.touched) {
                    <span class="absolute right-3 top-3 text-red-500">!</span>
                  }
                </div>
                @if (userForm.get('fullname')?.invalid && userForm.get('fullname')?.touched) {
                  <p class="mt-1 text-sm text-red-600">Le nom complet est requis</p>
                }
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Numéro de téléphone *</label>
                <div class="relative">
                  <input
                    type="tel"
                    formControlName="phoneNo"
                    placeholder="+257 XX XX XX XX"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                  />
                  @if (userForm.get('phoneNo')?.invalid && userForm.get('phoneNo')?.touched) {
                    <span class="absolute right-3 top-3 text-red-500">!</span>
                  }
                </div>
                @if (userForm.get('phoneNo')?.invalid && userForm.get('phoneNo')?.touched) {
                  <p class="mt-1 text-sm text-red-600">Le numéro de téléphone est requis</p>
                }
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <div class="relative">
                  <input
                    type="email"
                    formControlName="email"
                    placeholder="exemple@email.com"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                  />
                  @if (userForm.get('email')?.invalid && userForm.get('email')?.touched) {
                    <span class="absolute right-3 top-3 text-red-500">!</span>
                  }
                </div>
                @if (userForm.get('email')?.invalid && userForm.get('email')?.touched) {
                  <p class="mt-1 text-sm text-red-600">Un email valide est requis</p>
                }
              </div>
            </div>
          </div>

          <!-- Location Section -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4">
              <h2 class="text-xl font-semibold text-white flex items-center gap-2">
                Localisation
              </h2>
            </div>
            <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Code pays *</label>
                <input
                  type="text"
                  formControlName="countryCode"
                  placeholder="Ex: BI, FR, US"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-200"
                />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nom du pays *</label>
                <input
                  type="text"
                  formControlName="countryName"
                  placeholder="Ex: Burundi, France, USA"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          <!-- Pharma Section -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
              <h2 class="text-xl font-semibold text-white flex items-center gap-2">
                Information Pharma
              </h2>
            </div>
            <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nom Pharma *</label>
                <input
                  type="text"
                  formControlName="pharmaName"
                  placeholder="Nom de la pharmacie"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Code Pharma *</label>
                <input
                  type="text"
                  formControlName="pharmaCode"
                  placeholder="Code de la pharmacie"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          <!-- Role Section -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4">
              <h2 class="text-xl font-semibold text-white flex items-center gap-2">
                Rôle & Accès
              </h2>
            </div>
            <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Code Rôle *</label>
                <input
                  type="text"
                  formControlName="roleCode"
                  placeholder="Ex: ADMIN, USER"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                />
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nom Rôle *</label>
                <input
                  type="text"
                  formControlName="roleName"
                  placeholder="Ex: Administrateur, Utilisateur"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          <!-- Password Section (Create Mode Only) -->
          @if (!isEditMode()) {
            <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div class="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-4">
                <h2 class="text-xl font-semibold text-white flex items-center gap-2">
                  Mot de passe
                </h2>
              </div>
              <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Mot de passe *</label>
                  <div class="relative">
                    <input
                      [type]="showPassword() ? 'text' : 'password'"
                      formControlName="password"
                      placeholder="••••••••"
                      class="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition-all duration-200"
                    />
                    <button
                      type="button"
                      (click)="togglePasswordVisibility()"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none flex items-center justify-center"
                      aria-label="Toggle password visibility"
                    >
                      @if (showPassword()) {
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      } @else {
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      }
                    </button>
                      @if (userForm.get('password')?.invalid && userForm.get('password')?.touched) {
                      <span class="absolute right-16 top-3 text-red-500">!</span>
                    }
                  </div>
                  @if (userForm.get('password')?.invalid && userForm.get('password')?.touched) {
                    <p class="mt-1 text-sm text-red-600">Le mot de passe est requis</p>
                  }
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Confirmer mot de passe *</label>
                  <div class="relative">
                    <input
                      [type]="showConfirmPassword() ? 'text' : 'password'"
                      formControlName="password1"
                      placeholder="••••••••"
                      class="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition-all duration-200"
                    />
                    <button
                      type="button"
                      (click)="toggleConfirmPasswordVisibility()"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none flex items-center justify-center"
                      aria-label="Toggle password visibility"
                    >
                      @if (showConfirmPassword()) {
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      } @else {
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      }
                    </button>
                    @if (passwordMismatch()) {
                      <span class="absolute right-16 top-3 text-red-500">!</span>
                    }
                  </div>
                  @if (passwordMismatch()) {
                    <p class="mt-1 text-sm text-red-600">Les mots de passe ne correspondent pas</p>
                  }
                </div>
              </div>
            </div>
          }

          <!-- Profile Image Section -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-4">
              <h2 class="text-xl font-semibold text-white flex items-center gap-2">
                Photo de profil
              </h2>
            </div>
            <div class="p-6">
              <div class="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 cursor-pointer" (click)="fileInput.click()">
                <input
                  #fileInput
                  type="file"
                  (change)="onFileChange($event)"
                  accept="image/*"
                  class="hidden"
                />
                <p class="mt-2 text-sm text-gray-600">
                  <span class="font-semibold text-blue-600">Cliquez pour télécharger</span> ou glissez-déposez
                </p>
                <p class="text-xs text-gray-500 mt-1">PNG, JPG, GIF jusqu'à 10MB</p>
                @if (selectedFile()) {
                  <div class="mt-4 inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg">
                    <span class="font-medium">{{ selectedFile()?.name }}</span>
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              type="submit"
              [disabled]="userForm.invalid || submitting() || passwordMismatch()"
              class="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none flex items-center justify-center gap-2"
            >
              @if (submitting()) {
                <span>Enregistrement...</span>
              } @else {
                <span>{{ isEditMode() ? 'Mettre à jour' : 'Créer' }}</span>
              }
            </button>
            <button
              type="button"
              (click)="cancel()"
              class="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span>Annuler</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class UserFormComponent {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  userForm: FormGroup;
  selectedFile = signal<File | null>(null);
  loading = signal(false);
  submitting = signal(false);
  error = signal<string | null>(null);
  userId = signal<string | null>(null);
  showPassword = signal(false);
  showConfirmPassword = signal(false);

  isEditMode = computed(() => !!this.userId());

  constructor() {
    this.userForm = this.fb.group({
      username: ['', Validators.required],
      fullname: ['', Validators.required],
      phoneNo: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      countryCode: ['', Validators.required],
      countryName: ['', Validators.required],
      pharmaName: ['', Validators.required],
      pharmaCode: ['', Validators.required],
      password: [''],
      password1: [''],
      roleCode: ['', Validators.required],
      roleName: ['', Validators.required],
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.userId.set(id);
      this.loadUser(id);
    }
  }

  loadUser(id: string) {
    this.loading.set(true);
    // For now, skip loading individual user since the endpoint doesn't exist
    // In a real implementation, you would need to add getUserById to the service
    this.loading.set(false);
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile.set(input.files[0]);
    }
  }

  passwordMismatch(): boolean {
    const password = this.userForm.get('password')?.value;
    const password1 = this.userForm.get('password1')?.value;
    return password && password1 && password !== password1;
  }

  togglePasswordVisibility() {
    this.showPassword.update(v => !v);
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword.update(v => !v);
  }

  onSubmit() {
    if (this.userForm.invalid || (this.passwordMismatch() && !this.isEditMode())) return;

    this.submitting.set(true);
    this.error.set(null);

    if (this.isEditMode()) {
      const command: UpdateUserCommand = {
        userCode: this.userId()!,
        username: this.userForm.value.username,
        fullname: this.userForm.value.fullname,
        phoneNo: this.userForm.value.phoneNo,
        email: this.userForm.value.email,
        countryCode: this.userForm.value.countryCode,
        countryName: this.userForm.value.countryName,
        pharmaName: this.userForm.value.pharmaName,
        pharmaCode: this.userForm.value.pharmaCode,
        roleCode: this.userForm.value.roleCode,
        roleName: this.userForm.value.roleName,
        image: this.selectedFile() || undefined,
      };
      this.userService.updateUser(command).subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: () => {
          this.error.set('Failed to update user');
          this.submitting.set(false);
        }
      });
    } else {
      const command: CreateUserCommand = {
        username: this.userForm.value.username,
        fullname: this.userForm.value.fullname,
        phoneNo: this.userForm.value.phoneNo,
        email: this.userForm.value.email,
        countryCode: this.userForm.value.countryCode,
        countryName: this.userForm.value.countryName,
        pharmaName: this.userForm.value.pharmaName,
        pharmaCode: this.userForm.value.pharmaCode,
        password: this.userForm.value.password,
        password1: this.userForm.value.password1,
        roleCode: this.userForm.value.roleCode,
        roleName: this.userForm.value.roleName,
        image: this.selectedFile() || undefined,
      };
      this.userService.createUser(command).subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: () => {
          this.error.set('Failed to create user');
          this.submitting.set(false);
        }
      });
    }
  }

  cancel() {
    this.router.navigate(['/users']);
  }
}
