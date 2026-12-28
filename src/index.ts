import type { Core } from '@strapi/strapi';

// Actions that the Public (unauthenticated) role needs for the frontend forms.
const PUBLIC_PERMISSIONS = [
  'api::inquiry.inquiry.create',
];

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const publicRole = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } });

    if (!publicRole) return;

    for (const action of PUBLIC_PERMISSIONS) {
      const existing = await strapi.db
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action, role: publicRole.id } });

      if (existing) {
        if (!existing.enabled) {
          await strapi.db
            .query('plugin::users-permissions.permission')
            .update({ where: { id: existing.id }, data: { enabled: true } });
          strapi.log.info(`[bootstrap] Enabled permission: ${action}`);
        }
      } else {
        await strapi.db
          .query('plugin::users-permissions.permission')
          .create({ data: { action, enabled: true, role: publicRole.id } });
        strapi.log.info(`[bootstrap] Created permission: ${action}`);
      }
    }
  },
};
