import { computed, inject, Service, signal } from '@angular/core';
import { Categoria, Clase } from '../modelos/clase';
import { BehaviorSubject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { ClasesApi } from './clases-api';
import { mensajeDeApi } from './errores';

interface Resultado {
  cargando: boolean;
  error: string | null;
  clases: Clase[];
}

@Service()
export class Catalogo {
  private readonly api = inject(ClasesApi);

  private readonly busquedas = new BehaviorSubject<string>('');

  private readonly resultado = toSignal(
    this.busquedas.pipe(
      switchMap((q) =>
        this.api.listar(q).pipe(
          map((clases): Resultado => ({ cargando: false, error: null, clases })),
          catchError((e) =>
            of<Resultado>({ cargando: false, error: mensajeDeApi(e), clases: [] })
          ),
          startWith<Resultado>({ cargando: true, error: null, clases: [] })
        )
      )
    ),
    { initialValue: { cargando: true, error: null, clases: [] } }
  );

  private readonly clases = computed(() => this.resultado().clases);
  readonly cargando = computed(() => this.resultado().cargando);
  readonly error = computed(() => this.resultado().error);

  readonly categoria = signal<Categoria | 'todas'>('todas');
  readonly seleccionada = signal<Clase | null>(null);

  private readonly _texto = signal('');
  readonly texto = this._texto.asReadonly();

  readonly visibles = computed(() => {
    const categoria = this.categoria();
    const todas = this.clases();
    return categoria === 'todas'
      ? todas
      : todas.filter((clase) => clase.categoria === categoria);
  });

  readonly minutosTotales = computed(() =>
    this.visibles().reduce((total, clase) => total + clase.duracionMin, 0)
  );

  filtrar(categoria: Categoria | 'todas'): void {
    this.categoria.set(categoria);
    const elegida = this.seleccionada();

    if (elegida && categoria !== 'todas' && elegida.categoria !== categoria) {
      this.seleccionada.set(null);
    }
  }

  seleccionar(clase: Clase): void {
    this.seleccionada.update((actual) => (actual === clase ? null : clase));
  }

  buscar(texto: string): void {
    this._texto.set(texto);
    this.seleccionada.set(null);
    this.busquedas.next(texto);
  }

  recargar(): void {
    this.seleccionada.set(null);
    this.busquedas.next(this.busquedas.value);
  }
}