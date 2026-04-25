import {
  pgTable,
  serial,
  varchar,
  timestamp,
  boolean,
  text,
  pgSchema,
} from 'drizzle-orm/pg-core';

// GLOBAL SCHEMA
export const tenants = pgTable('tenants', {
  id: varchar('id', { length: 255 }).primaryKey(), // Logto Organization ID
  name: varchar('name', { length: 255 }).notNull(),
  subdomain: varchar('subdomain', { length: 255 }).notNull().unique(),
  schemaName: varchar('schema_name', { length: 255 }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// TENANT-SPECIFIC SCHEMA (Dynamic)
export function getTenantSchema(schemaName: string) {
  const tenantSchema = pgSchema(schemaName);

  const users = tenantSchema.table('users', {
    id: serial('id').primaryKey(),
    logtoId: varchar('logto_id', { length: 255 }).notNull().unique(),
    email: varchar('email', { length: 255 }).notNull(),
    name: varchar('name', { length: 255 }),
    isActive: boolean('is_active').default(true),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
  });

  const roles = tenantSchema.table('roles', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 50 }).notNull().unique(),
    description: text('description'),
  });

  const userRoles = tenantSchema.table('user_roles', {
    id: serial('id').primaryKey(),
    userId: serial('user_id').references(() => users.id),
    roleId: serial('role_id').references(() => roles.id),
  });

  const testContent = tenantSchema.table('test_content', {
    id: serial('id').primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    content: text('content'),
    createdAt: timestamp('created_at').defaultNow(),
  });

  return { users, roles, userRoles, testContent };
}
