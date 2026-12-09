import type { Schema, Struct } from '@strapi/strapi';

export interface ArtistEducation extends Struct.ComponentSchema {
  collectionName: 'components_artist_educations';
  info: {
    description: 'A degree or programme the artist studied.';
    displayName: 'Education';
  };
  attributes: {
    degree: Schema.Attribute.String;
    institution: Schema.Attribute.String & Schema.Attribute.Required;
    year: Schema.Attribute.String;
  };
}

export interface ArtistExhibition extends Struct.ComponentSchema {
  collectionName: 'components_artist_exhibitions';
  info: {
    description: '';
    displayName: 'Exhibition';
  };
  attributes: {
    location: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    year: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ArtistExternalLink extends Struct.ComponentSchema {
  collectionName: 'components_artist_external_links';
  info: {
    description: 'Official site, gallery page or reference page. Used for schema sameAs.';
    displayName: 'External Link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ArtistMuseumCollection extends Struct.ComponentSchema {
  collectionName: 'components_artist_museum_collections';
  info: {
    description: 'A museum that holds work by this artist. List only verified entries.';
    displayName: 'Museum Collection';
  };
  attributes: {
    city: Schema.Attribute.String;
    institution: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ArtistMuseumRep extends Struct.ComponentSchema {
  collectionName: 'components_artist_museum_reps';
  info: {
    description: '';
    displayName: 'Museum Representation';
  };
  attributes: {
    city: Schema.Attribute.String;
    country: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 3;
      }>;
    museum: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ArtistPublication extends Struct.ComponentSchema {
  collectionName: 'components_artist_publications';
  info: {
    description: 'A book, essay or criticism about the artist.';
    displayName: 'Publication';
  };
  attributes: {
    publisher: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['Book', 'Essay', 'Criticism']>;
    year: Schema.Attribute.String;
  };
}

export interface ArtistRepresentation extends Struct.ComponentSchema {
  collectionName: 'components_artist_representations';
  info: {
    description: 'A gallery that represents the artist.';
    displayName: 'Representation';
  };
  attributes: {
    city: Schema.Attribute.String;
    gallery: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ArtistSelectedExhibition extends Struct.ComponentSchema {
  collectionName: 'components_artist_selected_exhibitions';
  info: {
    description: 'A solo or group exhibition. List only verified entries.';
    displayName: 'Selected Exhibition';
  };
  attributes: {
    city: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['Solo', 'Group']>;
    venue: Schema.Attribute.String;
    year: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ArtworkAdditionalImage extends Struct.ComponentSchema {
  collectionName: 'components_artwork_additional_images';
  info: {
    description: 'Extra views of an artwork, such as the reverse, a detail or an installation shot.';
    displayName: 'Additional Image';
  };
  attributes: {
    caption: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    viewLabel: Schema.Attribute.Enumeration<
      ['Reverse', 'Detail', 'Installation', 'Frame']
    > &
      Schema.Attribute.Required;
  };
}

export interface ArtworkExhibitionEntry extends Struct.ComponentSchema {
  collectionName: 'components_artwork_exhibition_entries';
  info: {
    description: 'An exhibition this artwork was shown in.';
    displayName: 'Exhibition Entry';
  };
  attributes: {
    location: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    year: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ArtworkLiteratureEntry extends Struct.ComponentSchema {
  collectionName: 'components_artwork_literature_entries';
  info: {
    description: 'A publication that features this artwork.';
    displayName: 'Literature Entry';
  };
  attributes: {
    citation: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ArtworkProvenanceEntry extends Struct.ComponentSchema {
  collectionName: 'components_artwork_provenance_entries';
  info: {
    description: 'One owner or sale line in the provenance list.';
    displayName: 'Provenance Entry';
  };
  attributes: {
    line: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MissionValueCard extends Struct.ComponentSchema {
  collectionName: 'components_mission_value_cards';
  info: {
    description: '';
    displayName: 'Value Card';
  };
  attributes: {
    dark: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    description: '';
    displayName: 'Nav Link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedOrgType extends Struct.ComponentSchema {
  collectionName: 'components_shared_org_types';
  info: {
    description: '';
    displayName: 'Org Type';
  };
  attributes: {
    iconKey: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_process_steps';
  info: {
    description: '';
    displayName: 'Process Step';
    icon: 'layer';
  };
  attributes: {
    dark: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    stepNumber: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaKeywords: Schema.Attribute.Text;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    description: '';
    displayName: 'Social Link';
  };
  attributes: {
    label: Schema.Attribute.String;
    platform: Schema.Attribute.Enumeration<
      [
        'instagram',
        'twitter',
        'facebook',
        'linkedin',
        'youtube',
        'tiktok',
        'other',
      ]
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTeamMember extends Struct.ComponentSchema {
  collectionName: 'components_shared_team_members';
  info: {
    description: '';
    displayName: 'Team Member';
    icon: 'user';
  };
  attributes: {
    bio: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    portrait: Schema.Attribute.Media<'images'>;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTickerItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_ticker_items';
  info: {
    description: '';
    displayName: 'Ticker Item';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'artist.education': ArtistEducation;
      'artist.exhibition': ArtistExhibition;
      'artist.external-link': ArtistExternalLink;
      'artist.museum-collection': ArtistMuseumCollection;
      'artist.museum-rep': ArtistMuseumRep;
      'artist.publication': ArtistPublication;
      'artist.representation': ArtistRepresentation;
      'artist.selected-exhibition': ArtistSelectedExhibition;
      'artwork.additional-image': ArtworkAdditionalImage;
      'artwork.exhibition-entry': ArtworkExhibitionEntry;
      'artwork.literature-entry': ArtworkLiteratureEntry;
      'artwork.provenance-entry': ArtworkProvenanceEntry;
      'mission.value-card': MissionValueCard;
      'shared.nav-link': SharedNavLink;
      'shared.org-type': SharedOrgType;
      'shared.process-step': SharedProcessStep;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
      'shared.team-member': SharedTeamMember;
      'shared.ticker-item': SharedTickerItem;
    }
  }
}
