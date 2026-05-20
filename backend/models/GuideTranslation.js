import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const GuideTranslation = sequelize.define(
  'GuideTranslation',
  {
    guide_slug: {
      type: DataTypes.STRING(64),
      primaryKey: true,
      allowNull: false,
      references: {
        model: 'guides',
        key: 'slug',
      },
    },
    locale: {
      type: DataTypes.STRING(8),
      primaryKey: true,
      allowNull: false,
    },
    title:            { type: DataTypes.TEXT, allowNull: true },
    country:          { type: DataTypes.TEXT, allowNull: true },
    city:             { type: DataTypes.TEXT, allowNull: true },
    circuit:          { type: DataTypes.TEXT, allowNull: true },
    weather_location: { type: DataTypes.TEXT, allowNull: true },
    circuit_info:     { type: DataTypes.JSONB, allowNull: true },
    guide_sections:   { type: DataTypes.JSONB, allowNull: true },
    hotels:           { type: DataTypes.JSONB, allowNull: true },
  },
  {
    timestamps: true,
    underscored: true,
    tableName: 'guide_translations',
  }
)

export default GuideTranslation
