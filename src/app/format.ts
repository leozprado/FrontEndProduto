import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCurrencyMask]',
  standalone: true,
})
export class CurrencyMaskDirective {
  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event'])
  onInput(event: any): void {
    let value = event.target.value;

    // Remove tudo que não é número
    value = value.replace(/\D/g, '');

    // Converte para número e divide por 100 para ter centavos
    const numericValue = parseFloat(value) / 100;

    // Formata como moeda brasileira
    if (!isNaN(numericValue)) {
      event.target.value = numericValue.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
  }

  @HostListener('blur', ['$event'])
  onBlur(event: any): void {
    let value = event.target.value;

    // Remove pontos e vírgulas para converter em número
    value = value.replace(/\./g, '').replace(',', '.');

    const numericValue = parseFloat(value);

    if (!isNaN(numericValue)) {
      event.target.value = numericValue.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
  }
}
