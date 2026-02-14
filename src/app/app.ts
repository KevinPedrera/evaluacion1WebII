import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { Formulario } from "./shared/formulario/formulario";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Formulario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    ngOnInit(): void {
    initFlowbite();
  }
}
