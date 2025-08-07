import { Component, inject, signal } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { DialogData } from '../../interfaces/dialogData.interface';
import { MatButtonModule } from '@angular/material/button';
import { RecipesService } from '../../services/recipes.service';
import { Router } from '@angular/router';

@Component({
  selector: 'fl-dialog',
  imports: [
    MatDialogContent,
    MatDialogTitle,
    MatDialogActions,
    MatButtonModule,
  ],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
})
export class DialogComponent {
  readonly dialogRef = inject(MatDialogRef<DialogComponent>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  readonly id = signal(this.data.id);
  readonly title = signal(this.data.title);

  constructor(private recipesService: RecipesService, private router: Router) {}

  public close(): void {
    this.dialogRef.close();
  }

  public onDelete(): void {
    this.dialogRef.close(true);
    this.recipesService.deleteRecipeById(this.id()).subscribe(() => {
      this.router.navigate(['/home']);
    });
  }
}
