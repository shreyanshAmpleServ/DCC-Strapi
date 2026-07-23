import type { Schema, Struct } from '@strapi/strapi';

export interface SharedActionBtnWrapper extends Struct.ComponentSchema {
  collectionName: 'components_shared_action_btn_wrappers';
  info: {
    description: '';
    displayName: 'ActionBtnWrapper';
  };
  attributes: {
    article: Schema.Attribute.Relation<'oneToOne', 'api::article.article'>;
    link: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedArticleFaqs extends Struct.ComponentSchema {
  collectionName: 'components_shared_article_faqs';
  info: {
    description: '';
    displayName: 'ArticleFaqs';
  };
  attributes: {
    answer: Schema.Attribute.RichText;
    question: Schema.Attribute.String;
  };
}

export interface SharedCarouselButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_carousel_buttons';
  info: {
    description: '';
    displayName: 'ActionButton';
  };
  attributes: {
    article: Schema.Attribute.Relation<'oneToOne', 'api::article.article'>;
    link: Schema.Attribute.Text;
    name: Schema.Attribute.String;
  };
}

export interface SharedCoreService extends Struct.ComponentSchema {
  collectionName: 'components_shared_core_services';
  info: {
    description: '';
    displayName: 'Service';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedHtmlMarkdownWrapper extends Struct.ComponentSchema {
  collectionName: 'components_shared_html_markdown_wrappers';
  info: {
    description: '';
    displayName: 'HtmlMarkdownWrapper';
  };
  attributes: {
    body: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedMediaWrapper extends Struct.ComponentSchema {
  collectionName: 'components_shared_media_wrappers';
  info: {
    description: '';
    displayName: 'MediaWrapper';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'videos'> &
      Schema.Attribute.Required;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
    thumbnail_image: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedPersonalQuoteRequestDetail
  extends Struct.ComponentSchema {
  collectionName: 'components_shared_personal_quote_request_details';
  info: {
    description: '';
    displayName: 'PersonalQuoteRequestDetail';
  };
  attributes: {
    email: Schema.Attribute.Email & Schema.Attribute.Required;
    message: Schema.Attribute.Text & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    phone: Schema.Attribute.BigInteger & Schema.Attribute.Required;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedQuoteWrapper extends Struct.ComponentSchema {
  collectionName: 'components_shared_quote_wrappers';
  info: {
    description: '';
    displayName: 'QuoteWrapper';
  };
  attributes: {
    body: Schema.Attribute.RichText & Schema.Attribute.Required;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedRenderBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_render_blocks';
  info: {
    description: '';
    displayName: 'RenderBlock';
  };
  attributes: {
    fontSize: Schema.Attribute.Enumeration<
      [
        'font-size:10px',
        'font-size:12px',
        'font-size:15px',
        'font-size:16px',
        'font-size:18px',
        'font-size:20px',
        'font-size:22px',
        'font-size:23px',
        'font-size:24px',
        'font-size:25px',
        'font-size:1rem',
        'font-size:2rem',
        'font-size:3rem',
        'font-size:4rem',
        'font-size:5rem',
        'font-size:6rem',
        'font-size:26px',
        'font-size:27px',
        'font-size:28px',
        'font-size:29px',
        'font-size:30px',
        'font-size:31px',
        'font-size:32px',
        'font-size:33px',
        'font-size:34px',
        'font-size:35px',
        'font-size:36px',
        'font-size:37px',
        'font-size:38px',
        'font-size:39px',
        'font-size:40px',
        'font-size:41px',
        'font-size:42px',
        'font-size:43px',
        'font-size:44px',
        'font-size:45px',
        'font-size:46px',
        'font-size:47px',
        'font-size:48px',
        'font-size:49px',
        'font-size:50px',
      ]
    >;
    height: Schema.Attribute.String;
    htmlCSSClasses: Schema.Attribute.Text;
    innerHtmlCSSClasses: Schema.Attribute.Text;
    innerStyleCSS: Schema.Attribute.JSON;
    margin: Schema.Attribute.Enumeration<
      [
        'mt-1',
        'mb-1',
        'mt-1 mb-1',
        'mt-2',
        'mb-2',
        'mt-2 mb-2',
        'mt-3',
        'mb-3',
        'mt-3 mb-3',
        'mt-4',
        'mb-4',
        'mt-4 mb-4',
        'mt-5',
        'mb-5',
        'mt-5 mb-5',
      ]
    >;
    marginTop: Schema.Attribute.String;
    padding: Schema.Attribute.Enumeration<
      [
        'pt-1',
        'pb-1',
        'pt-1 pb-1',
        'pt-2',
        'pb-2',
        'pt-2 pb-2',
        'pt-3',
        'pb-3',
        'pt-3 pb-3',
        'pt-4',
        'pb-4',
        'pt-4 pb-4',
        'pt-5',
        'pb-5',
        'pt-5 pb-5',
      ]
    >;
    styleCSS: Schema.Attribute.JSON;
    value: Schema.Attribute.Enumeration<
      [
        'Half',
        'Full',
        'COLUMN-PERCENTAGE-5',
        'COLUMN-PERCENTAGE-10',
        'COLUMN-PERCENTAGE-15',
        'COLUMN-PERCENTAGE-20',
        'COLUMN-PERCENTAGE-25',
        'COLUMN-PERCENTAGE-30',
        'COLUMN-PERCENTAGE-35',
        'COLUMN-PERCENTAGE-40',
        'COLUMN-PERCENTAGE-45',
        'COLUMN-PERCENTAGE-50',
        'COLUMN-PERCENTAGE-55',
        'COLUMN-PERCENTAGE-60',
        'COLUMN-PERCENTAGE-65',
        'COLUMN-PERCENTAGE-66',
        'COLUMN-PERCENTAGE-34',
        'COLUMN-PERCENTAGE-67',
        'COLUMN-PERCENTAGE-33',
        'COLUMN-PERCENTAGE-68',
        'COLUMN-PERCENTAGE-32',
        'COLUMN-PERCENTAGE-69',
        'COLUMN-PERCENTAGE-31',
        'COLUMN-PERCENTAGE-70',
        'COLUMN-PERCENTAGE-75',
        'COLUMN-PERCENTAGE-80',
        'COLUMN-PERCENTAGE-85',
        'COLUMN-PERCENTAGE-90',
        'COLUMN-PERCENTAGE-95',
        'COLUMN-PERCENTAGE-100',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Half'>;
    width: Schema.Attribute.String;
  };
}

export interface SharedRichHtmlEditor extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_html_editors';
  info: {
    description: '';
    displayName: 'Rich Html Editor';
  };
  attributes: {};
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedRichTextMarkdownWrapper extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_text_markdown_wrappers';
  info: {
    description: '';
    displayName: 'RichTextMarkdownWrapper';
  };
  attributes: {
    body: Schema.Attribute.RichText & Schema.Attribute.Required;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    additionalMetaTags: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metakeywords: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedSliderWrapper extends Struct.ComponentSchema {
  collectionName: 'components_shared_slider_wrappers';
  info: {
    description: '';
    displayName: 'sliderWrapper';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true> & Schema.Attribute.Required;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedStackFileComp extends Struct.ComponentSchema {
  collectionName: 'components_shared_stack_file_comps';
  info: {
    displayName: 'StackFileComp';
  };
  attributes: {
    file: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStackImages extends Struct.ComponentSchema {
  collectionName: 'components_shared_stack_images';
  info: {
    description: '';
    displayName: 'StackImages';
    icon: 'stack';
  };
  attributes: {
    files: Schema.Attribute.Component<'shared.stack-file-comp', true>;
    renderBlock: Schema.Attribute.Component<'shared.render-block', false> &
      Schema.Attribute.Required;
  };
}

export interface SharedTeamSocialAccount extends Struct.ComponentSchema {
  collectionName: 'components_shared_team_social_accounts';
  info: {
    description: '';
    displayName: 'Team Social Account';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    svgIcon: Schema.Attribute.Text;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.action-btn-wrapper': SharedActionBtnWrapper;
      'shared.article-faqs': SharedArticleFaqs;
      'shared.carousel-button': SharedCarouselButton;
      'shared.core-service': SharedCoreService;
      'shared.html-markdown-wrapper': SharedHtmlMarkdownWrapper;
      'shared.media': SharedMedia;
      'shared.media-wrapper': SharedMediaWrapper;
      'shared.personal-quote-request-detail': SharedPersonalQuoteRequestDetail;
      'shared.quote': SharedQuote;
      'shared.quote-wrapper': SharedQuoteWrapper;
      'shared.render-block': SharedRenderBlock;
      'shared.rich-html-editor': SharedRichHtmlEditor;
      'shared.rich-text': SharedRichText;
      'shared.rich-text-markdown-wrapper': SharedRichTextMarkdownWrapper;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.slider-wrapper': SharedSliderWrapper;
      'shared.stack-file-comp': SharedStackFileComp;
      'shared.stack-images': SharedStackImages;
      'shared.team-social-account': SharedTeamSocialAccount;
    }
  }
}
