import { inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { AvisoService } from '../ui/aviso.service';
import type { RolNombre } from '../models';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return true;
  }
  return router.createUrlTree(['/login']);
};

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return router.createUrlTree([auth.home()]);
  }
  return true;
};

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const aviso = inject(AvisoService);

  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  const requeridos = route.data['roles'] as readonly RolNombre[] | undefined;
  if (!requeridos || requeridos.length === 0) {
    return true;
  }

  // Sin permiso se vuelve a su pantalla de inicio (nunca a una que tampoco ve)
  // y se explica el motivo; antes la URL desaparecía sin mensaje (A5-H02).
  if (auth.hasAnyRole(requeridos)) {
    return true;
  }
  aviso.mostrar('Tu rol no tiene permiso para acceder a esa sección.');
  return router.createUrlTree([auth.home()]);
};

/**
 * `/venta` sin modo (o con `mesas`) vuelve al mapa de mesas, que conserva su
 * flujo de rondas. Delivery y Apps exigen su permiso granular.
 */
export const modoVentaGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const aviso = inject(AvisoService);
  const modo = route.queryParamMap.get('modo');

  if (!modo || modo === 'mesas') {
    return router.createUrlTree(['/venta-local']);
  }
  if (modo === 'delivery' && !auth.hasPermission('delivery.propio')) {
    aviso.mostrar('Tu rol no tiene permiso para el delivery propio.');
    return router.createUrlTree(['/venta-local']);
  }
  if (modo === 'apps' && !auth.hasPermission('delivery.externo')) {
    aviso.mostrar('Tu rol no tiene permiso para el delivery de apps.');
    return router.createUrlTree(['/venta-local']);
  }
  if (modo !== 'mostrador' && modo !== 'delivery' && modo !== 'apps') {
    aviso.mostrar('Ese modo de venta no está disponible.');
    return router.createUrlTree(['/venta-local']);
  }
  return true;
};
