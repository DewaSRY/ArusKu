# Styling Setup - Tailwind CSS + Vuetify

This project uses both **Tailwind CSS** and **Vuetify** for styling, giving you the flexibility to use utility-first classes alongside Material Design components.

## 🎨 What's Configured

### Tailwind CSS
- ✅ Full Tailwind CSS v4.x setup
- ✅ Custom color palette matching your brand (primary: #667eea, secondary: #764ba2)
- ✅ Custom components (btn, card, input)
- ✅ Responsive utilities
- ✅ Custom gradient utilities

### Vuetify
- ✅ Vuetify v3.x with Material Design components
- ✅ Material Design Icons (@mdi/font)
- ✅ Custom theme colors matching Tailwind
- ✅ SSR support enabled
- ✅ Light and dark themes configured

## 📁 File Structure

```
client/portal/
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── tailwind.css          # Tailwind base styles
│   └── pages/
│       └── demo.vue                   # Demo page showcasing both
├── plugins/
│   └── vuetify.ts                     # Vuetify configuration
├── tailwind.config.js                 # Tailwind configuration
└── nuxt.config.ts                     # Main config with both modules
```

## 🚀 Usage Examples

### Using Tailwind CSS

```vue
<template>
  <!-- Utility classes -->
  <div class="flex items-center justify-between p-4 bg-primary rounded-lg">
    <h1 class="text-2xl font-bold text-white">Hello</h1>
    <button class="btn btn-primary">Click Me</button>
  </div>

  <!-- Custom components -->
  <div class="card">
    <input type="text" class="input" placeholder="Enter text" />
  </div>

  <!-- Gradient utilities -->
  <h1 class="text-gradient">Beautiful Gradient Text</h1>
  <div class="bg-gradient-primary text-white p-6">Gradient Background</div>
</template>
```

### Using Vuetify Components

```vue
<template>
  <v-app>
    <!-- Material Design components -->
    <v-btn color="primary">Primary Button</v-btn>
    
    <v-card>
      <v-card-title>Card Title</v-card-title>
      <v-card-text>Card content here</v-card-text>
    </v-card>

    <v-text-field
      label="Username"
      variant="outlined"
    />

    <v-alert type="success">Operation successful!</v-alert>
  </v-app>
</template>
```

### Combining Both

```vue
<template>
  <!-- Vuetify component with Tailwind utilities -->
  <v-card class="hover:shadow-2xl transition-all duration-300">
    <v-card-title class="bg-gradient-primary text-white">
      <h2 class="text-2xl font-bold">Combined Styling</h2>
    </v-card-title>
    <v-card-text>
      <div class="grid grid-cols-2 gap-4">
        <v-btn color="primary" class="rounded-full">Button 1</v-btn>
        <button class="btn btn-outline">Button 2</button>
      </div>
    </v-card-text>
  </v-card>
</template>
```

## 🎯 When to Use Each

### Use Tailwind CSS for:
- Quick layouts and spacing
- Responsive design utilities
- Custom styling needs
- Text formatting
- Flexbox and Grid layouts
- Quick prototyping

### Use Vuetify for:
- Complex Material Design components
- Forms with validation
- Data tables
- Navigation drawers
- Dialogs and modals
- Date pickers and selects
- Consistent Material Design look

## 🎨 Custom Colors

Both frameworks use the same color palette:

```javascript
{
  primary: '#667eea',      // Purple
  secondary: '#764ba2',    // Dark Purple
  accent: '#ffd700',       // Gold
  success: '#4CAF50',      // Green
  error: '#ff5252',        // Red
  warning: '#FFC107',      // Amber
  info: '#2196F3',         // Blue
}
```

## 📦 Custom Tailwind Components

Pre-built utility components:

- `.btn` - Base button styles
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.btn-outline` - Outlined button
- `.card` - Card container
- `.input` - Form input
- `.text-gradient` - Gradient text effect
- `.bg-gradient-primary` - Primary gradient background

## 🔧 Customization

### Tailwind Colors
Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'custom-color': '#your-color',
    },
  },
}
```

### Vuetify Theme
Edit `plugins/vuetify.ts`:

```typescript
theme: {
  themes: {
    light: {
      colors: {
        primary: '#your-color',
      },
    },
  },
}
```

## 📱 Responsive Design

Both frameworks work together for responsive design:

```vue
<template>
  <!-- Tailwind responsive classes -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <!-- Vuetify components -->
    <v-card v-for="item in items" :key="item.id">
      <v-card-text class="text-center">{{ item.name }}</v-card-text>
    </v-card>
  </div>
</template>
```

## 🎬 Live Demo

Visit `/demo` in your application to see both frameworks in action with interactive examples!

## 📚 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vuetify Documentation](https://vuetifyjs.com/)
- [Material Design Icons](https://pictogrammers.com/library/mdi/)
