import { mysqlTable, varchar, boolean, int, decimal, timestamp } from 'drizzle-orm/mysql-core';

// On défini le schéma ici. C'est ce qui sera utilisé pour créer la table dans la base de données.
// On utilise les types de Drizzle pour définir les colonnes de la table.
// Chaque colonne est définie avec un type, une longueur (si applicable) et des contraintes
export const todos = mysqlTable('todos', {
  id: varchar('id', { length: 36 }).primaryKey(),
  text: varchar('text', { length: 500 }).notNull(),
  isCompleted: boolean('is_completed').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()
});

//Table des différents rôles utilisateurs
export const userRoles = mysqlTable('user_roles', {
  id: varchar('id', { length: 36 }).primaryKey(),
  description: varchar('description', { length: 100 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()
});

//Table des utilisateurs
export const users = mysqlTable('users', {
  id: varchar('id', { length: 36 }).primaryKey(),
  firstName: varchar('firstName', { length: 100 }).notNull(),
  lastName: varchar('lastName', { length: 100 }).notNull(),
  email: varchar('email', { length: 100 }).notNull().unique(),
  password: varchar('password', { length: 200 }).notNull(),
  roleId: varchar('roleId', { length: 36 }).notNull().references(() => userRoles.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()  
});

//Table des types de lits 
export const bedTypes = mysqlTable('bed_types', {
  id: varchar('id', { length: 36 }).primaryKey(),
  description: varchar('description', { length: 100 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()
});

//Table des types de chambres 
export const bedroomTypes = mysqlTable('bedroomTypes', {
  id: varchar('id', { length: 36 }).primaryKey(),
  description: varchar('description', { length: 100 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()
});

//Table des lits
export const bedrooms = mysqlTable('bedrooms', {
  id: varchar('id', { length: 36 }).primaryKey(),
  bedroomNumber: int('bedroomNumber').notNull().unique(),
  bedroomType: varchar('bedroomType', {length: 36}).notNull().references(() => bedroomTypes.id),
  description: varchar('description', {length: 200}).notNull(),
  nbMaxClients: int('nbMaxClients').notNull(),
  sizeInMeterSquare: decimal('sizeInMeterSquare', {precision: 10, scale: 2, mode: "number"}).notNull(),
  bed1: varchar('bed1', { length: 36 }).notNull().references(() => bedTypes.id),
  bed2: varchar('bed2', { length: 36 }).references(() => bedTypes.id),
  price: decimal('price', {precision: 10, scale: 2, mode: "number"}).notNull(),
  hotelName: varchar('hotelName', {length: 100}).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()
})

export const reservations = mysqlTable('reservations', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('userId', { length: 36 }).notNull().references(() => users.id),
  bedroomId: varchar('bedroomId', { length: 36 }).notNull().references(() => bedrooms.id),
  startDate: timestamp('startDate').notNull(),
  endDate: timestamp('endDate').notNull(),
  nbClients: int('nbClients').notNull(),
  totalPrice: decimal('totalPrice', { precision: 10, scale: 2, mode: "number" }).notNull(),
  transactionId: varchar('transactionId', {length: 36}),
  status: varchar('status', {length: 50}).notNull().default('pending'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull()
})