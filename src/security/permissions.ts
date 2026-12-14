// Política inicial; deve ser aplicada também no servidor, com identidade autenticada.
export type Role = 'owner' | 'manager' | 'cashier' | 'stockkeeper';
export type Permission = 'sale:create' | 'sale:own:read' | 'stock:read' | 'stock:entry' | 'product:create' | 'price:update' | 'credit:create' | 'credit:all:read' | 'revenue:read' | 'profit:read' | 'cost:read' | 'staff:manage' | 'sale:cancel' | 'discount:approve' | 'cash:own:close' | 'audit:read';
const cashier: Permission[] = ['sale:create','sale:own:read','stock:read','credit:create','cash:own:close'];
const manager: Permission[] = [...cashier,'stock:entry','product:create','price:update','credit:all:read','sale:cancel','discount:approve'];
const policy: Record<Role, readonly Permission[]> = {
 owner: [...manager,'revenue:read','profit:read','cost:read','staff:manage','audit:read'],
 manager,
 cashier,
 stockkeeper: ['stock:read','stock:entry']
};
export function can(role: unknown, permission: Permission): boolean {
 return typeof role === 'string' && Object.prototype.hasOwnProperty.call(policy, role) && policy[role as Role].includes(permission);
}
export function requirePermission(role: unknown, permission: Permission): void {
 if (!can(role, permission)) throw new Error('Acesso negado');
}
