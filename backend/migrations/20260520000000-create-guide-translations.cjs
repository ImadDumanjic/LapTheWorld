'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('guide_translations', {
      guide_slug: {
        type: Sequelize.STRING(64),
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'guides',
          key: 'slug',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      locale: {
        type: Sequelize.STRING(8),
        allowNull: false,
        primaryKey: true,
      },
      title: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      country: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      city: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      circuit: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      weather_location: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      circuit_info: {
        type: Sequelize.JSONB,
        allowNull: true,
      },
      guide_sections: {
        type: Sequelize.JSONB,
        allowNull: true,
      },
      hotels: {
        type: Sequelize.JSONB,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
    });

    await queryInterface.addIndex('guide_translations', ['locale'], {
      name: 'guide_translations_locale_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('guide_translations');
  },
};
