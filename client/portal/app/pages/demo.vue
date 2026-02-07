<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const { t } = useI18n()
const snackbar = ref(false)
const snackbarText = ref('')
const drawer = ref(true)
const selectedTab = ref('tailwind')

const showSnackbar = (text: string) => {
  snackbarText.value = text
  snackbar.value = true
}
</script>

<template>
  <v-app>
    <!-- App Bar -->
    <v-app-bar color="primary" prominent>
      <v-app-bar-nav-icon @click="drawer = !drawer"/>
      <v-toolbar-title class="text-white font-bold">
        ArusKu - {{ $t('demo.title') }}
      </v-toolbar-title>
      <v-spacer/>
      <v-btn icon to="/dashboard">
        <v-icon>mdi-view-dashboard</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Navigation Drawer -->
    <v-navigation-drawer v-model="drawer" permanent>
      <v-list>
        <v-list-item prepend-icon="mdi-home" :title="$t('dashboard.title')" to="/dashboard"/>
        <v-list-item prepend-icon="mdi-palette" :title="$t('demo.title')" to="/demo" active/>
        <v-list-item prepend-icon="mdi-account" title="Profile"/>
        <v-list-item prepend-icon="mdi-cog" :title="$t('nav.settings')"/>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-6">
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-gradient mb-2">{{ $t('demo.title') }}</h1>
          <p class="text-gray-600">{{ $t('demo.description') }}</p>
        </div>

        <!-- Tabs -->
        <v-tabs v-model="selectedTab" bg-color="primary" class="mb-6">
          <v-tab value="tailwind">
            <v-icon start>mdi-wind</v-icon>
            {{ $t('demo.tabs.tailwind') }}
          </v-tab>
          <v-tab value="vuetify">
            <v-icon start>mdi-vuetify</v-icon>
            {{ $t('demo.tabs.vuetify') }}
          </v-tab>
          <v-tab value="combined">
            <v-icon start>mdi-merge</v-icon>
            Combined
          </v-tab>
        </v-tabs>

        <v-window v-model="selectedTab">
          <!-- Tailwind Tab -->
          <v-window-item value="tailwind">
            <div class="space-y-6">
              <div class="card">
                <h2 class="text-2xl font-bold mb-4 text-primary-600">{{ $t('demo.tabs.tailwind') }}</h2>
                
                <!-- Buttons -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-3">{{ $t('demo.tailwind.buttons') }}</h3>
                  <div class="flex flex-wrap gap-3">
                    <button class="btn btn-primary">{{ $t('demo.tailwind.primary') }}</button>
                    <button class="btn btn-secondary">{{ $t('demo.tailwind.secondary') }}</button>
                    <button class="btn btn-outline">Outline Button</button>
                    <button class="btn bg-green-500 text-white hover:bg-green-600">{{ $t('common.success') }}</button>
                    <button class="btn bg-red-500 text-white hover:bg-red-600">{{ $t('demo.tailwind.danger') }}</button>
                  </div>
                </div>

                <!-- Cards Grid -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-3">{{ $t('demo.tailwind.cards') }}</h3>
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="card hover:shadow-xl transition-shadow">
                      <div class="text-4xl mb-2">💰</div>
                      <h4 class="text-lg font-bold mb-2">{{ $t('dashboard.balance') }}</h4>
                      <p class="text-3xl font-bold text-primary">Rp 5,000,000</p>
                    </div>
                    <div class="card hover:shadow-xl transition-shadow bg-gradient-to-br from-green-400 to-green-600 text-white">
                      <div class="text-4xl mb-2">📈</div>
                      <h4 class="text-lg font-bold mb-2">{{ $t('transaction.income') }}</h4>
                      <p class="text-3xl font-bold">Rp 8,000,000</p>
                    </div>
                    <div class="card hover:shadow-xl transition-shadow bg-gradient-to-br from-red-400 to-red-600 text-white">
                      <div class="text-4xl mb-2">📉</div>
                      <h4 class="text-lg font-bold mb-2">{{ $t('transaction.expense') }}</h4>
                      <p class="text-3xl font-bold">Rp 3,000,000</p>
                    </div>
                  </div>
                </div>

                <!-- Form Elements -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-3">{{ $t('demo.tailwind.forms') }}</h3>
                  <div class="space-y-4 max-w-md">
                    <input type="text" class="input" :placeholder="$t('demo.tailwind.firstNamePlaceholder')" >
                    <input type="email" class="input" :placeholder="$t('auth.enterEmail')" >
                    <select class="input">
                      <option>{{ $t('category.title') }}</option>
                      <option>Food</option>
                      <option>Transport</option>
                      <option>Entertainment</option>
                    </select>
                    <textarea class="input" rows="3" :placeholder="$t('transaction.description')"/>
                  </div>
                </div>

                <!-- Badges and Tags -->
                <div>
                  <h3 class="text-xl font-semibold mb-3">Badges & Tags</h3>
                  <div class="flex flex-wrap gap-2">
                    <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">{{ $t('transaction.income') }}</span>
                    <span class="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">{{ $t('transaction.expense') }}</span>
                    <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Active</span>
                    <span class="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">Pending</span>
                    <span class="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">Premium</span>
                  </div>
                </div>
              </div>
            </div>
          </v-window-item>

          <!-- Vuetify Tab -->
          <v-window-item value="vuetify">
            <div class="space-y-6">
              <v-card>
                <v-card-title class="text-h5">{{ $t('demo.tabs.vuetify') }}</v-card-title>
                <v-card-text>
                  <!-- Buttons -->
                  <div class="mb-6">
                    <h3 class="text-h6 mb-3">{{ $t('demo.vuetify.buttons') }}</h3>
                    <div class="d-flex flex-wrap gap-2">
                      <v-btn color="primary">{{ $t('demo.tailwind.primary') }}</v-btn>
                      <v-btn color="secondary">{{ $t('demo.tailwind.secondary') }}</v-btn>
                      <v-btn color="success">{{ $t('common.success') }}</v-btn>
                      <v-btn color="error">{{ $t('common.error') }}</v-btn>
                      <v-btn variant="outlined" color="primary">{{ $t('demo.vuetify.outlined') }}</v-btn>
                      <v-btn variant="text" color="primary">{{ $t('demo.vuetify.text') }}</v-btn>
                      <v-btn variant="tonal" color="primary">Tonal</v-btn>
                    </div>
                  </div>

                  <!-- Alerts -->
                  <div class="mb-6">
                    <h3 class="text-h6 mb-3">Alerts</h3>
                    <v-alert type="success" class="mb-2">Transaction completed successfully!</v-alert>
                    <v-alert type="info" class="mb-2">New features are available.</v-alert>
                    <v-alert type="warning" class="mb-2">Your session will expire soon.</v-alert>
                    <v-alert type="error">Failed to process transaction.</v-alert>
                  </div>

                  <!-- Chips -->
                  <div class="mb-6">
                    <h3 class="text-h6 mb-3">Chips</h3>
                    <div class="d-flex flex-wrap gap-2">
                      <v-chip color="primary">{{ $t('demo.tailwind.primary') }}</v-chip>
                      <v-chip color="secondary">{{ $t('demo.tailwind.secondary') }}</v-chip>
                      <v-chip color="success">{{ $t('common.success') }}</v-chip>
                      <v-chip color="error">{{ $t('common.error') }}</v-chip>
                      <v-chip closable>Closable</v-chip>
                      <v-chip prepend-icon="mdi-account">With Icon</v-chip>
                    </div>
                  </div>

                  <!-- Text Fields -->
                  <div class="mb-6">
                    <h3 class="text-h6 mb-3">{{ $t('demo.vuetify.forms') }}</h3>
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field :label="$t('auth.username')" variant="outlined"/>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field :label="$t('auth.email')" type="email" variant="outlined"/>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field :label="$t('auth.password')" type="password" variant="filled"/>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-select
                          :label="$t('category.title')"
                          :items="['Food', 'Transport', 'Entertainment', 'Bills']"
                          variant="outlined"
                        />
                      </v-col>
                    </v-row>
                  </div>

                  <!-- Progress -->
                  <div>
                    <h3 class="text-h6 mb-3">Progress Indicators</h3>
                    <v-progress-linear color="primary" :model-value="75" height="20" class="mb-2">
                      <strong>75%</strong>
                    </v-progress-linear>
                    <v-progress-circular
                      :model-value="60"
                      :size="70"
                      :width="7"
                      color="secondary"
                      class="mr-4"
                    >
                      60%
                    </v-progress-circular>
                    <v-progress-circular
                      indeterminate
                      color="primary"
                      :size="50"
                    />
                  </div>
                </v-card-text>
                <v-card-actions>
                  <v-btn color="primary" @click="showSnackbar('Vuetify is awesome!')">Show Snackbar</v-btn>
                  <v-btn color="secondary">{{ $t('demo.tailwind.learnMore') }}</v-btn>
                </v-card-actions>
              </v-card>
            </div>
          </v-window-item>

          <!-- Combined Tab -->
          <v-window-item value="combined">
            <div class="space-y-6">
              <v-card class="hover:shadow-2xl transition-all duration-300">
                <v-card-title class="bg-gradient-primary text-white">
                  <h2 class="text-2xl font-bold">Tailwind + Vuetify Combined</h2>
                </v-card-title>
                <v-card-text class="pt-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Left Column -->
                    <div>
                      <h3 class="text-xl font-bold mb-4 text-gradient">User Information</h3>
                      <v-form>
                        <div class="space-y-4">
                          <v-text-field
                            label="Full Name"
                            variant="outlined"
                            class="rounded-lg"
                          />
                          <v-text-field
                            label="Email Address"
                            type="email"
                            variant="outlined"
                          />
                          <v-select
                            label="Account Type"
                            :items="['Personal', 'Business', 'Premium']"
                            variant="outlined"
                          />
                        </div>
                      </v-form>
                    </div>

                    <!-- Right Column -->
                    <div>
                      <h3 class="text-xl font-bold mb-4 text-gradient">Quick Stats</h3>
                      <div class="space-y-4">
                        <div class="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                          <div class="flex items-center justify-between">
                            <div>
                              <p class="text-sm opacity-90">Total Transactions</p>
                              <p class="text-3xl font-bold">1,234</p>
                            </div>
                            <v-icon size="48" class="opacity-50">mdi-chart-line</v-icon>
                          </div>
                        </div>
                        <div class="card bg-gradient-to-r from-green-500 to-green-600 text-white">
                          <div class="flex items-center justify-between">
                            <div>
                              <p class="text-sm opacity-90">This Month</p>
                              <p class="text-3xl font-bold">+Rp 2.5M</p>
                            </div>
                            <v-icon size="48" class="opacity-50">mdi-trending-up</v-icon>
                          </div>
                        </div>
                        <div class="card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                          <div class="flex items-center justify-between">
                            <div>
                              <p class="text-sm opacity-90">Categories</p>
                              <p class="text-3xl font-bold">24</p>
                            </div>
                            <v-icon size="48" class="opacity-50">mdi-tag-multiple</v-icon>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Action Buttons -->
                  <div class="mt-8 flex flex-wrap gap-3">
                    <v-btn color="primary" size="large" prepend-icon="mdi-content-save">
                      Save Changes
                    </v-btn>
                    <button class="btn btn-outline">
                      Cancel
                    </button>
                    <v-btn variant="tonal" color="secondary" append-icon="mdi-arrow-right">
                      Next Step
                    </v-btn>
                  </div>
                </v-card-text>
              </v-card>

              <!-- Feature List -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <v-card class="hover:scale-105 transition-transform">
                  <v-card-text class="text-center pa-6">
                    <v-icon size="64" color="primary" class="mb-4">mdi-rocket-launch</v-icon>
                    <h4 class="text-lg font-bold mb-2">Fast Development</h4>
                    <p class="text-gray-600">Build UIs quickly with both frameworks</p>
                  </v-card-text>
                </v-card>
                <v-card class="hover:scale-105 transition-transform">
                  <v-card-text class="text-center pa-6">
                    <v-icon size="64" color="secondary" class="mb-4">mdi-palette</v-icon>
                    <h4 class="text-lg font-bold mb-2">Beautiful Design</h4>
                    <p class="text-gray-600">Combine Material Design with utility classes</p>
                  </v-card-text>
                </v-card>
                <v-card class="hover:scale-105 transition-transform">
                  <v-card-text class="text-center pa-6">
                    <v-icon size="64" color="success" class="mb-4">mdi-check-circle</v-icon>
                    <h4 class="text-lg font-bold mb-2">Best of Both</h4>
                    <p class="text-gray-600">Use the right tool for each component</p>
                  </v-card-text>
                </v-card>
              </div>
            </div>
          </v-window-item>
        </v-window>
      </v-container>
    </v-main>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar" :timeout="3000" color="success">
      {{ snackbarText }}
      <template #actions>
        <v-btn variant="text" @click="snackbar = false">Close</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<style scoped>
/* You can mix Tailwind utilities with Vuetify components seamlessly */
</style>
