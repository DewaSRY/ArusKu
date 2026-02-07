# ArusKu Portal - API Integration

## Overview

This Nuxt application is integrated with the ArusKu backend API using:
- **Axios** for HTTP requests
- **Pinia** for state management
- **Zod** for type validation and schemas

## Project Structure

```
client/portal/
├── api/                    # API service modules
│   ├── auth.ts            # Authentication endpoints
│   ├── category.ts        # Category management
│   ├── transaction.ts     # Transaction management
│   └── test.ts            # Test endpoints
├── stores/                 # Pinia stores
│   ├── auth.ts            # Authentication state
│   ├── category.ts        # Category state
│   └── transaction.ts     # Transaction state
├── types/
│   └── schemas.ts         # Zod schemas and TypeScript types
├── composables/
│   └── useApiClient.ts    # Axios client with interceptors
├── middleware/            # Route middleware
│   ├── auth.ts           # Protected routes
│   └── guest.ts          # Guest-only routes
└── plugins/
    ├── axios.ts          # Axios plugin
    └── auth-restore.client.ts  # Restore auth on page load
```

## Configuration

### Environment Variables

Create a `.env` file in the portal directory:

```bash
NUXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

## Usage Examples

### 1. Authentication

#### Login Page
```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'guest', // Only accessible when not logged in
})

const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  username: '',
  password: '',
})

const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  try {
    loading.value = true
    error.value = ''
    
    await authStore.login(form.value)
    
    // Redirect to dashboard on success
    router.push('/dashboard')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <h1>Login</h1>
    
    <form @submit.prevent="handleLogin">
      <div>
        <label>Username</label>
        <input v-model="form.username" type="text" required />
      </div>
      
      <div>
        <label>Password</label>
        <input v-model="form.password" type="password" required />
      </div>
      
      <div v-if="error" class="error">{{ error }}</div>
      
      <button type="submit" :disabled="loading">
        {{ loading ? 'Logging in...' : 'Login' }}
      </button>
    </form>
  </div>
</template>
```

#### Signup Page
```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'guest',
})

const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  username: '',
  email: '',
  password: '',
})

const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleSignup = async () => {
  try {
    loading.value = true
    error.value = ''
    
    await authStore.signup(form.value)
    
    success.value = true
    
    // Redirect to login after successful signup
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Signup failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="signup-page">
    <h1>Sign Up</h1>
    
    <div v-if="success" class="success">
      Account created successfully! Redirecting to login...
    </div>
    
    <form v-else @submit.prevent="handleSignup">
      <div>
        <label>Username</label>
        <input v-model="form.username" type="text" required />
      </div>
      
      <div>
        <label>Email</label>
        <input v-model="form.email" type="email" required />
      </div>
      
      <div>
        <label>Password</label>
        <input v-model="form.password" type="password" required />
      </div>
      
      <div v-if="error" class="error">{{ error }}</div>
      
      <button type="submit" :disabled="loading">
        {{ loading ? 'Creating account...' : 'Sign Up' }}
      </button>
    </form>
  </div>
</template>
```

### 2. Categories Management

```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'auth', // Protected route
})

const categoryStore = useCategoryStore()
const { categories, loading, error } = storeToRefs(categoryStore)

// Fetch all categories on mount
onMounted(async () => {
  await categoryStore.fetchAll()
})

// Create new category
const createCategory = async () => {
  try {
    await categoryStore.create({
      name: 'Food',
      type: 'EXPENSE',
      icon: 'food-icon',
      color: '#FF5733',
    })
    
    console.log('Category created successfully')
  } catch (err) {
    console.error('Failed to create category:', err)
  }
}

// Update category
const updateCategory = async (id: number) => {
  try {
    await categoryStore.update(id, {
      name: 'Updated Food',
      type: 'EXPENSE',
      icon: 'food-icon',
      color: '#FF6633',
    })
    
    console.log('Category updated successfully')
  } catch (err) {
    console.error('Failed to update category:', err)
  }
}

// Delete category
const deleteCategory = async (id: number) => {
  if (confirm('Are you sure you want to delete this category?')) {
    try {
      await categoryStore.delete(id)
      console.log('Category deleted successfully')
    } catch (err) {
      console.error('Failed to delete category:', err)
    }
  }
}

// Filter categories
const filterCategories = async () => {
  await categoryStore.fetchFiltered({
    type: 'EXPENSE',
    page: 0,
    size: 10,
    sortBy: 'name',
    sortDirection: 'ASC',
  })
}
</script>

<template>
  <div class="categories-page">
    <h1>Categories</h1>
    
    <button @click="createCategory">Create New Category</button>
    <button @click="filterCategories">Filter Expenses</button>
    
    <div v-if="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    
    <div v-if="categories.length">
      <div v-for="category in categories" :key="category.id" class="category-item">
        <div :style="{ color: category.color }">
          {{ category.icon }} {{ category.name }}
        </div>
        <span>{{ category.type }}</span>
        
        <button @click="updateCategory(category.id)">Edit</button>
        <button @click="deleteCategory(category.id)">Delete</button>
      </div>
    </div>
  </div>
</template>
```

### 3. Transactions Management

```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const transactionStore = useTransactionStore()
const categoryStore = useCategoryStore()

const { transactionsList, loading, totalIncome, totalExpense, balance } = storeToRefs(transactionStore)
const { categories } = storeToRefs(categoryStore)

// Fetch data on mount
onMounted(async () => {
  await Promise.all([
    transactionStore.fetchAll(),
    categoryStore.fetchAll(),
  ])
})

// Create transaction
const createTransaction = async (categoryId: number) => {
  try {
    await transactionStore.create({
      amount: 50000,
      type: 'EXPENSE',
      categoryId,
      description: 'Lunch at restaurant',
      transactionDate: new Date().toISOString().split('T')[0],
    })
    
    console.log('Transaction created successfully')
  } catch (err) {
    console.error('Failed to create transaction:', err)
  }
}

// Filter transactions
const filterTransactions = async () => {
  await transactionStore.filter({
    type: 'EXPENSE',
    startDate: '2026-01-01',
    endDate: '2026-01-31',
    minAmount: 10000,
    maxAmount: 100000,
    page: 0,
    size: 20,
  })
}

// Pagination
const nextPage = () => transactionStore.nextPage()
const previousPage = () => transactionStore.previousPage()

// Delete transaction
const deleteTransaction = async (id: number) => {
  if (confirm('Are you sure you want to delete this transaction?')) {
    try {
      await transactionStore.delete(id)
      console.log('Transaction deleted successfully')
    } catch (err) {
      console.error('Failed to delete transaction:', err)
    }
  }
}
</script>

<template>
  <div class="transactions-page">
    <h1>Transactions</h1>
    
    <!-- Summary -->
    <div class="summary">
      <div class="summary-item">
        <span>Total Income:</span>
        <span class="income">{{ totalIncome.toLocaleString('id-ID') }}</span>
      </div>
      <div class="summary-item">
        <span>Total Expense:</span>
        <span class="expense">{{ totalExpense.toLocaleString('id-ID') }}</span>
      </div>
      <div class="summary-item">
        <span>Balance:</span>
        <span :class="balance >= 0 ? 'income' : 'expense'">
          {{ balance.toLocaleString('id-ID') }}
        </span>
      </div>
    </div>
    
    <button @click="filterTransactions">Filter Transactions</button>
    
    <div v-if="loading">Loading...</div>
    
    <div v-if="transactionsList.length">
      <div v-for="transaction in transactionsList" :key="transaction.id" class="transaction-item">
        <div class="transaction-info">
          <span class="date">{{ transaction.transactionDate }}</span>
          <span class="category">{{ transaction.category.name }}</span>
          <span class="description">{{ transaction.description }}</span>
        </div>
        
        <div class="transaction-amount" :class="transaction.type.toLowerCase()">
          {{ transaction.type === 'INCOME' ? '+' : '-' }}
          Rp {{ transaction.amount.toLocaleString('id-ID') }}
        </div>
        
        <button @click="deleteTransaction(transaction.id)">Delete</button>
      </div>
      
      <!-- Pagination -->
      <div class="pagination">
        <button @click="previousPage" :disabled="!transactionStore.hasPreviousPage">
          Previous
        </button>
        <span>Page {{ transactionStore.currentPage + 1 }} of {{ transactionStore.totalPages }}</span>
        <button @click="nextPage" :disabled="!transactionStore.hasNextPage">
          Next
        </button>
      </div>
    </div>
  </div>
</template>
```

### 4. Using Composables Directly (Alternative to Stores)

If you prefer to use composables directly instead of stores:

```vue
<script setup lang="ts">
const authApi = useAuthApi()
const categoryApi = useCategoryApi()
const transactionApi = useTransactionApi()

// Direct API calls
const login = async () => {
  try {
    const response = await authApi.login({
      username: 'johndoe',
      password: 'password123',
    })
    console.log('Logged in:', response)
  } catch (error) {
    console.error('Login failed:', error)
  }
}

const getCategories = async () => {
  try {
    const categories = await categoryApi.getAll()
    console.log('Categories:', categories)
  } catch (error) {
    console.error('Failed to fetch categories:', error)
  }
}

const getTransactions = async () => {
  try {
    const transactions = await transactionApi.getAll({
      page: 0,
      size: 10,
    })
    console.log('Transactions:', transactions)
  } catch (error) {
    console.error('Failed to fetch transactions:', error)
  }
}
</script>
```

### 5. Accessing Auth User Info

```vue
<script setup lang="ts">
const authStore = useAuthStore()
const { isLoggedIn, userInfo } = storeToRefs(authStore)

const handleLogout = async () => {
  await authStore.logout()
  navigateTo('/login')
}
</script>

<template>
  <div v-if="isLoggedIn">
    <p>Welcome, {{ userInfo.username }}!</p>
    <p>Email: {{ userInfo.email }}</p>
    <button @click="handleLogout">Logout</button>
  </div>
</template>
```

## API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /signup` - Register new user
- `POST /login` - Login and get JWT tokens
- `POST /refresh` - Refresh access token
- `POST /logout` - Logout user

### Categories (`/api/categories`)
- `POST /` - Create category
- `GET /` - Get all categories
- `GET /filter` - Get filtered categories (paginated)
- `GET /type/{type}` - Get categories by type
- `GET /{id}` - Get category by ID
- `PUT /{id}` - Update category
- `DELETE /{id}` - Delete category

### Transactions (`/api/transactions`)
- `POST /` - Create transaction
- `GET /` - Get all transactions (paginated)
- `GET /filter` - Filter transactions (paginated)
- `GET /{id}` - Get transaction by ID
- `PUT /{id}` - Update transaction
- `DELETE /{id}` - Delete transaction

### Test (`/api/test`)
- `GET /public` - Public test endpoint
- `GET /user` - Protected test endpoint

## Type Safety with Zod

All API requests and responses are validated using Zod schemas. This ensures type safety and runtime validation:

```typescript
import { LoginRequestSchema, type LoginRequest } from '~/types/schemas'

// This will throw an error if the data doesn't match the schema
const data: LoginRequest = LoginRequestSchema.parse({
  username: 'john',
  password: '123456',
})
```

## Error Handling

Errors from the API are automatically caught and stored in the respective store's `error` property. You can access them like this:

```vue
<script setup lang="ts">
const categoryStore = useCategoryStore()
const { error } = storeToRefs(categoryStore)
</script>

<template>
  <div v-if="error" class="error-message">
    {{ error }}
  </div>
</template>
```

## Token Management

- Access tokens are automatically added to all requests via Axios interceptors
- When an access token expires (401 error), the app automatically tries to refresh it
- If refresh fails, the user is logged out and redirected to the login page
- Tokens are persisted in localStorage and restored on page reload

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Notes

- All protected routes should use the `auth` middleware
- Login/signup pages should use the `guest` middleware
- The API base URL can be configured via the `NUXT_PUBLIC_API_BASE_URL` environment variable
- All date fields use ISO format (e.g., `2026-02-06`)
- Amounts are handled as numbers in the frontend (converted to BigDecimal in backend)
