export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  statusCode: number;
  timestamp: string;
}

export interface UserPermissions {
  canCreateApiKeys: boolean;
  canManageUsers: boolean;
  canViewAnalytics: boolean;
  canExportData: boolean;
}

export interface LoginResponseData {
  _id: string;
  username: string;
  email: string;
  role: 'super_admin' | 'client_admin' | 'client_viewer';
  clientId?: string;
  isActive: boolean;
  permissions: UserPermissions;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardResponseData {
  stats: {
    totalHits: number;
    errorHits: number;
    successHits: number;
    errorRate: number;
    avgLatency: number;
    uniqueServices: number;
    uniqueEndpoints: number;
    timeRange: {
      start: string;
      end: string;
    };
  };
  topEndpoints: Array<{
    serviceName: string;
    endpoint: string;
    method: string;
    totalHits: number;
    avgLatency: string;
    errorHits: number;
    errorRate: string;
  }>;
  recentActivity: Array<{
    serviceName: string;
    endpoint: string;
    method: string;
    totalHits: number;
    errorHits: number;
    avgLatency: string;
    minLatency: string;
    maxLatency: string;
    timeBucket: string;
  }>;
}

export interface ClientData {
  _id: string;
  name: string;
  slug: string;
  email: string;
  description: string;
  website: string;
  createdBy: string;
  isActive: boolean;
  settings: {
    dataRetentionDays: number;
    alertsEnabled: boolean;
    timezone: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ApiKeyData {
  _id: string;
  keyId: string;
  name: string;
  environment: string;
  description: string;
  clientId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Demo Users
export const demoUsers: Record<string, LoginResponseData> = {
  admin_demo: {
    _id: "60d5ecb8b392d700153ee000",
    username: "admin_demo",
    email: "admin@owlpi.com",
    role: "super_admin",
    isActive: true,
    permissions: {
      canCreateApiKeys: true,
      canManageUsers: true,
      canViewAnalytics: true,
      canExportData: true
    },
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  },
  client_admin_demo: {
    _id: "60d5ecb8b392d700153ee001",
    username: "client_admin_demo",
    email: "admin@acmecorp.com",
    role: "client_admin",
    clientId: "60d5ec49b392d700153ed888",
    isActive: true,
    permissions: {
      canCreateApiKeys: true,
      canManageUsers: true,
      canViewAnalytics: true,
      canExportData: true
    },
    createdAt: "2026-02-15T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  },
  viewer_demo: {
    _id: "60d5ecb8b392d700153ee002",
    username: "viewer_demo",
    email: "viewer@acmecorp.com",
    role: "client_viewer",
    clientId: "60d5ec49b392d700153ed888",
    isActive: true,
    permissions: {
      canCreateApiKeys: false,
      canManageUsers: false,
      canViewAnalytics: true,
      canExportData: false
    },
    createdAt: "2026-03-10T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  }
};

// Response Wrapper Helper
const createResponse = <T>(data: T): ApiResponse<T> => ({
  success: true,
  message: "Success",
  data,
  statusCode: 200,
  timestamp: new Date().toISOString()
});

// Demo Data Responses
export const usersResponse = createResponse<LoginResponseData[]>([
  demoUsers.client_admin_demo,
  demoUsers.viewer_demo,
  {
    _id: "60d5ecb8b392d700153ee003",
    username: "jdoe",
    email: "jdoe@acmecorp.com",
    role: "client_viewer",
    clientId: "60d5ec49b392d700153ed888",
    isActive: true,
    permissions: {
      canCreateApiKeys: false,
      canManageUsers: false,
      canViewAnalytics: true,
      canExportData: false
    },
    createdAt: "2026-04-01T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  }
]);

export const clientsResponse = createResponse<ClientData[]>([
  {
    _id: "60d5ec49b392d700153ed888",
    name: "Acme Corp",
    slug: "acme-corp",
    email: "contact@acmecorp.com",
    description: "Leading manufacturer of anvils and gadgets.",
    website: "https://acmecorp.com",
    createdBy: "60d5ecb8b392d700153ee000",
    isActive: true,
    settings: {
      dataRetentionDays: 30,
      alertsEnabled: true,
      timezone: "UTC"
    },
    createdAt: "2026-01-10T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  },
  {
    _id: "60d5ec49b392d700153ed889",
    name: "Globex Corporation",
    slug: "globex-corp",
    email: "info@globex.com",
    description: "Global high-tech company.",
    website: "https://globex.com",
    createdBy: "60d5ecb8b392d700153ee000",
    isActive: true,
    settings: {
      dataRetentionDays: 90,
      alertsEnabled: true,
      timezone: "America/New_York"
    },
    createdAt: "2026-02-20T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  }
]);

// Generating fake time series data for the last 24 hours
const generateTimeSeries = () => {
  const data = [];
  const now = new Date();
  for (let i = 23; i >= 0; i--) {
    const timeBucket = new Date(now.getTime() - i * 60 * 60 * 1000).toISOString();
    data.push({
      serviceName: "USER_SERVICE",
      endpoint: "/api/v1/users",
      method: "GET",
      totalHits: Math.floor(Math.random() * 5000) + 1000,
      errorHits: Math.floor(Math.random() * 50),
      avgLatency: (Math.random() * 50 + 10).toFixed(2),
      minLatency: "5.00",
      maxLatency: "150.00",
      timeBucket
    });
  }
  return data;
};

export const dashboardResponse = createResponse<DashboardResponseData>({
  stats: {
    totalHits: 128450,
    errorHits: 1240,
    successHits: 127210,
    errorRate: 0.96,
    avgLatency: 42,
    uniqueServices: 5,
    uniqueEndpoints: 14,
    timeRange: {
      start: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      end: new Date().toISOString()
    }
  },
  topEndpoints: [
    {
      serviceName: "USER_SERVICE",
      endpoint: "/api/v1/users",
      method: "GET",
      totalHits: 45200,
      avgLatency: "12.00",
      errorHits: 200,
      errorRate: "0.44"
    },
    {
      serviceName: "AUTH_SERVICE",
      endpoint: "/api/v1/auth/login",
      method: "POST",
      totalHits: 12400,
      avgLatency: "85.00",
      errorHits: 50,
      errorRate: "0.40"
    },
    {
      serviceName: "TELEMETRY_NODE",
      endpoint: "/api/v1/analytics",
      method: "GET",
      totalHits: 38200,
      avgLatency: "120.00",
      errorHits: 850,
      errorRate: "2.22"
    },
    {
      serviceName: "CONFIG_SERVICE",
      endpoint: "/api/v1/settings",
      method: "GET",
      totalHits: 8200,
      avgLatency: "45.00",
      errorHits: 10,
      errorRate: "0.12"
    }
  ],
  recentActivity: generateTimeSeries()
});

export const demoApiKeysResponse = createResponse<ApiKeyData[]>([
  {
    _id: "60d5ec49b392d700153ed900",
    keyId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    name: "Production Ingestion",
    environment: "production",
    description: "Primary production API key for telemetry ingestion",
    clientId: "60d5ec49b392d700153ed888",
    isActive: true,
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  },
  {
    _id: "60d5ec49b392d700153ed901",
    keyId: "f1e2d3c4-b5a6-0987-dcba-fe9876543210",
    name: "Staging Environment",
    environment: "staging",
    description: "Staging environment testing key",
    clientId: "60d5ec49b392d700153ed888",
    isActive: true,
    createdAt: "2026-03-01T00:00:00.000Z",
    updatedAt: "2026-06-18T00:00:00.000Z"
  },
  {
    _id: "60d5ec49b392d700153ed902",
    keyId: "11223344-5566-7788-99aa-bbccddeeff00",
    name: "Legacy Key (Deprecated)",
    environment: "production",
    description: "Old production key — scheduled for rotation",
    clientId: "60d5ec49b392d700153ed888",
    isActive: false,
    createdAt: "2026-01-05T00:00:00.000Z",
    updatedAt: "2026-04-10T00:00:00.000Z"
  }
]);

export const demoOrgDetailResponse = createResponse<ClientData>(
  clientsResponse.data[0]
);
