<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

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
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title class="text-white font-bold">
        ArusKu - Tailwind + Vuetify Demo
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn icon to="/dashboard">
        <v-icon>mdi-view-dashboard</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Navigation Drawer -->
    <v-navigation-drawer v-model="drawer" permanent>
      <v-list>
        <v-list-item prepend-icon="mdi-home" title="Dashboard" to="/dashboard"></v-list-item>
        <v-list-item prepend-icon="mdi-palette" title="Styles Demo" to="/demo" active></v-list-item>
        <v-list-item prepend-icon="mdi-account" title="Profile"></v-list-item>
        <v-list-item prepend-icon="mdi-cog" title="Settings"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-6">
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-gradient mb-2">Styling Framework Demo</h1>
          <p class="text-gray-600">Both Tailwind CSS and Vuetify are configured and working!</p>
        </div>

        <!-- Tabs -->
        <v-tabs v-model="selectedTab" bg-color="primary" class="mb-6">
          <v-tab value="tailwind">
            <v-icon start>mdi-wind</v-icon>
            Tailwind CSS
          </v-tab>
          <v-tab value="vuetify">
            <v-icon start>mdi-vuetify</v-icon>
            Vuetify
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
                <h2 class="text-2xl font-bold mb-4 text-primary-600">Tailwind CSS Components</h2>
                
                <!-- Buttons -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-3">Buttons</h3>
                  <div class="flex flex-wrap gap-3">
                    <button class="btn btn-primary">Primary Button</button>
                    <button class="btn btn-secondary">Secondary Button</button>
                    <button class="btn btn-outline">Outline Button</button>
                    <button class="btn bg-green-500 text-white hover:bg-green-600">Success</button>
                    <button class="btn bg-red-500 text-white hover:bg-red-600">Danger</button>
                  </div>
                </div>

                <!-- Cards Grid -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-3">Cards</h3>
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="card hover:shadow-xl transition-shadow">
                      <div class="text-4xl mb-2">💰</div>
                      <h4 class="text-lg font-bold mb-2">Total Balance</h4>
                      <p class="text-3xl font-bold text-primary">Rp 5,000,000</p>
                    </div>
                    <div class="card hover:shadow-xl transition-shadow bg-gradient-to-br from-green-400 to-green-600 text-white">
                      <div class="text-4xl mb-2">📈</div>
                      <h4 class="text-lg font-bold mb-2">Income</h4>
                      <p class="text-3xl font-bold">Rp 8,000,000</p>
                    </div>
                    <div class="card hover:shadow-xl transition-shadow bg-gradient-to-br from-red-400 to-red-600 text-white">
                      <div class="text-4xl mb-2">📉</div>
                      <h4 class="text-lg font-bold mb-2">Expenses</h4>
                      <p class="text-3xl font-bold">Rp 3,000,000</p>
                    </div>
                  </div>
                </div>

                <!-- Form Elements -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-3">Form Elements</h3>
                  <div class="space-y-4 max-w-md">
                    <input type="text" class="input" placeholder="Enter your name" />
                    <input type="email" class="input" placeholder="Enter your email" />
                    <select class="input">
                      <option>Select category</option>
                      <option>Food</option>
                      <option>Transport</option>
                      <option>Entertainment</option>
                    </select>
                    <textarea class="input" rows="3" placeholder="Description"></textarea>
                  </div>
                </div>

                <!-- Badges and Tags -->
                <div>
                  <h3 class="text-xl font-semibold mb-3">Badges & Tags</h3>
                  <div class="flex flex-wrap gap-2">
                    <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">Income</span>
                    <span class="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">Expense</span>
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
                <v-card-title class="text-h5">Vuetify Components</v-card-title>
                <v-card-text>
                  <!-- Buttons -->
                  <div class="mb-6">
                    <h3 class="text-h6 mb-3">Buttons</h3>
                    <div class="d-flex flex-wrap gap-2">
                      <v-btn color="primary">Primary</v-btn>
                      <v-btn color="secondary">Secondary</v-btn>
                      <v-btn color="success">Success</v-btn>
                      <v-btn color="error">Error</v-btn>
                      <v-btn variant="outlined" color="primary">Outlined</v-btn>
                      <v-btn variant="text" color="primary">Text</v-btn>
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
                      <v-chip color="primary">Primary</v-chip>
                      <v-chip color="secondary">Secondary</v-chip>
                      <v-chip color="success">Success</v-chip>
                      <v-chip color="error">Error</v-chip>
                      <v-chip closable>Closable</v-chip>
                      <v-chip prepend-icon="mdi-account">With Icon</v-chip>
                    </div>
                  </div>

                  <!-- Text Fields -->
                  <div class="mb-6">
                    <h3 class="text-h6 mb-3">Text Fields</h3>
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field label="Username" variant="outlined"></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field label="Email" type="email" variant="outlined"></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field label="Password" type="password" variant="filled"></v-text-field>
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-select
                          label="Category"
                          :items="['Food', 'Transport', 'Entertainment', 'Bills']"
                          variant="outlined"
                        ></v-select>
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
                    ></v-progress-circular>
                  </div>
                </v-card-text>
                <v-card-actions>
                  <v-btn color="primary" @click="showSnackbar('Vuetify is awesome!')">Show Snackbar</v-btn>
                  <v-btn color="secondary">Learn More</v-btn>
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
                          ></v-text-field>
                          <v-text-field
                            label="Email Address"
                            type="email"
                            variant="outlined"
                          ></v-text-field>
                          <v-select
                            label="Account Type"
                            :items="['Personal', 'Business', 'Premium']"
                            variant="outlined"
                          ></v-select>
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
      <template v-slot:actions>
        <v-btn variant="text" @click="snackbar = false">Close</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<style scoped>
/* You can mix Tailwind utilities with Vuetify components seamlessly */
</style>
