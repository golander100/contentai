export const typeDefs = `#graphql
  type Project {
    id: ID!
    name: String!
    description: String
    status: ProjectStatus!
    workspaceId: String!
    createdAt: String!
    updatedAt: String!
    assets: [Asset!]!
    schedules: [Schedule!]!
    intents: [Intent!]!
  }

  enum ProjectStatus {
    DRAFT
    PROCESSING
    COMPLETED
    FAILED
  }

  type Intent {
    id: ID!
    prompt: String!
    config: String # JSON string
    projectId: ID!
    createdAt: String!
    updatedAt: String!
  }

  type Asset {
    id: ID!
    name: String!
    type: AssetType!
    url: String
    metadata: String # JSON string
    projectId: ID!
    createdAt: String!
    updatedAt: String!
  }

  enum AssetType {
    VIDEO
    AUDIO
    IMAGE
    STORYBOARD
  }

  type Schedule {
    id: ID!
    platform: String!
    scheduledAt: String!
    status: String!
    projectId: ID!
    createdAt: String!
    updatedAt: String!
  }

  type TrendSignal {
    id: ID!
    platform: String!
    keyword: String!
    score: Float!
    metadata: String # JSON string
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    projects: [Project!]!
    project(id: ID!): Project
    trendSignals: [TrendSignal!]!
  }

  type Mutation {
    createProject(name: String!, description: String, workspaceId: String!): Project!
    updateProject(id: ID!, name: String, description: String, status: ProjectStatus): Project!
    deleteProject(id: ID!): Boolean!

    createIntent(projectId: ID!, prompt: String!, config: String): Intent!
    
    createAsset(projectId: ID!, name: String!, type: AssetType!, url: String, metadata: String): Asset!
    
    createSchedule(projectId: ID!, platform: String!, scheduledAt: String!): Schedule!
  }
`;
