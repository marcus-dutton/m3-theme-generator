import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
const MaterialComponents = [CommonModule, MatToolbarModule, MatIconModule, MatSidenavModule, MatButtonModule, ReactiveFormsModule];


@NgModule({
    imports: MaterialComponents,
    exports: MaterialComponents
})
export class MaterialModule { }
