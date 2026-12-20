import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: { kind: 'cloud' },
  cloud: { project: 'allif-portofolio/portofolio' },
  ui: {
    brand: {
      name: 'Allif Portfolio CMS',
    },
  },
  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      // KUNCI FORMAT DI SINI
      format: { 
        contentField: 'content',
      },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        subtitle: fields.text({ label: 'Subtitle' }),
        category: fields.text({ label: 'Category' }),
        year: fields.text({ label: 'Year' }),
        concept: fields.text({ label: 'Short Concept', multiline: true }),
        link: fields.url({
          label: 'Project Link (Optional)',
          description: 'Link to the live project or an external project page.',
        }),
        videoUrl: fields.url({
          label: 'Video URL (Optional)',
          description: 'YouTube, Vimeo, Google Drive preview, or direct video URL.',
        }),
        videoFile: fields.file({
          label: 'Upload Video (Optional)',
          description: 'Upload an MP4, WebM, or OGG video file. It will be backed up to Google Drive by GitHub Actions.',
          directory: 'public/assets/projects/videos',
          publicPath: '/assets/projects/videos/',
        }),
        previewImage: fields.image({
          label: 'Preview Image',
          directory: 'public/assets/projects',
          publicPath: '/assets/projects/',
        }),
        gallery: fields.array(
          fields.image({
            label: 'Gallery Image',
            directory: 'public/assets/projects',
            publicPath: '/assets/projects/',
          }),
          { label: 'Project Gallery' }
        ),
        galleryVideos: fields.array(
          fields.file({
            label: 'Gallery Video',
            description: 'Upload an MP4, WebM, or OGG video to the project gallery.',
            directory: 'public/assets/projects/videos/gallery',
            publicPath: '/assets/projects/videos/gallery/',
          }),
          { label: 'Project Gallery Videos' }
        ),
        // Gunakan fields.document tapi pastikan format outputnya markdown
        content: fields.document({ 
          label: 'Detailed Description',
          formatting: true,
          dividers: true,
          links: true,
          images: {
            directory: 'public/assets/projects',
            publicPath: '/assets/projects/',
          },
        }),
      },
    }),
  },
  singletons: {
    navigation: singleton({
      label: 'Menu dan redirect',
      path: 'src/content/settings/navigation',
      format: { data: 'json' },
      schema: {
        menu: fields.array(
          fields.object({
            name: fields.text({ label: 'Nama menu' }),
            url: fields.text({ label: 'URL tujuan' }),
            newTab: fields.checkbox({ label: 'Buka di tab baru' }),
          }),
          { label: 'Daftar menu', itemLabel: props => props.fields.name.value || 'Menu' }
        ),
        redirects: fields.array(
          fields.object({
            from: fields.text({ label: 'Path asal (contoh: /cv)' }),
            to: fields.text({ label: 'URL tujuan' }),
          }),
          { label: 'Daftar redirect', itemLabel: props => props.fields.from.value || 'Redirect' }
        ),
      },
    }),
    profile: singleton({
      label: 'Profil',
      path: 'src/content/settings/profile',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Nama lengkap', validation: { length: { min: 1 } } }),
        rolePrimary: fields.text({ label: 'Peran utama', validation: { length: { min: 1 } } }),
        roleSecondary: fields.text({ label: 'Peran kedua', validation: { length: { min: 1 } } }),
        location: fields.text({ label: 'Lokasi', validation: { length: { min: 1 } } }),
        age: fields.text({ label: 'Umur' }),
        portrait: fields.image({
          label: 'Foto hero',
          directory: 'public/assets',
          publicPath: '/assets/',
        }),
      },
    }),
    about: singleton({
      label: 'Tentang saya',
      path: 'src/content/settings/about',
      format: { data: 'json' },
      schema: {
        heading: fields.text({ label: 'Judul', multiline: true }),
        introduction: fields.text({ label: 'Paragraf utama', multiline: true }),
        detail: fields.text({ label: 'Paragraf detail', multiline: true }),
        logicLabel: fields.text({ label: 'Label logika' }),
        logicValue: fields.text({ label: 'Nilai logika' }),
        outputLabel: fields.text({ label: 'Label output' }),
        outputValue: fields.text({ label: 'Nilai output' }),
      },
    }),
    services: singleton({
      label: 'Layanan',
      path: 'src/content/settings/services',
      format: { data: 'json' },
      schema: {
        graphicDesignTitle: fields.text({ label: 'Judul Graphic Design' }),
        graphicDesignItems: fields.array(fields.text({ label: 'Layanan' }), {
          label: 'Daftar Graphic Design',
          itemLabel: props => props.value || 'Layanan',
        }),
        webEngineeringTitle: fields.text({ label: 'Judul Web Engineering' }),
        webEngineeringItems: fields.array(fields.text({ label: 'Layanan' }), {
          label: 'Daftar Web Engineering',
          itemLabel: props => props.value || 'Layanan',
        }),
      },
    }),
    experiences: singleton({
      label: 'Pengalaman',
      path: 'src/content/settings/experiences',
      format: { data: 'json' },
      schema: {
        items: fields.array(
          fields.object({
            id: fields.text({ label: 'ID unik' }),
            year: fields.text({ label: 'Periode' }),
            company: fields.text({ label: 'Organisasi/perusahaan' }),
            role: fields.text({ label: 'Peran' }),
            description: fields.text({ label: 'Deskripsi', multiline: true }),
            details: fields.array(fields.text({ label: 'Poin' }), { label: 'Detail pencapaian' }),
          }),
          { label: 'Daftar pengalaman', itemLabel: props => props.fields.company.value || 'Pengalaman' }
        ),
      },
    }),
    tech: singleton({
      label: 'Teknologi',
      path: 'src/content/settings/tech',
      format: { data: 'json' },
      schema: {
        core: fields.array(
          fields.object({
            name: fields.text({ label: 'Nama' }),
            icon: fields.text({ label: 'Nama file ikon' }),
            description: fields.text({ label: 'Deskripsi', multiline: true }),
          }),
          { label: 'Teknologi utama', itemLabel: props => props.fields.name.value || 'Teknologi' }
        ),
        support: fields.array(
          fields.object({
            name: fields.text({ label: 'Nama' }),
            icon: fields.text({ label: 'Nama file ikon' }),
            description: fields.text({ label: 'Deskripsi', multiline: true }),
          }),
          { label: 'Teknologi pendukung', itemLabel: props => props.fields.name.value || 'Teknologi' }
        ),
      },
    }),
    contact: singleton({
      label: 'Kontak dan penutup',
      path: 'src/content/settings/contact',
      format: { data: 'json' },
      schema: {
        headline: fields.text({ label: 'Headline', multiline: true }),
        description: fields.text({ label: 'Deskripsi', multiline: true }),
        phone: fields.text({ label: 'Nomor telepon' }),
        email: fields.text({ label: 'Email' }),
        location: fields.text({ label: 'Lokasi' }),
        thankYouText: fields.text({ label: 'Pesan Thank You', multiline: true }),
        greeting: fields.text({ label: 'Salam penutup' }),
        portrait: fields.image({
          label: 'Foto penutup',
          directory: 'public/assets',
          publicPath: '/assets/',
        }),
      },
    }),
  },
});