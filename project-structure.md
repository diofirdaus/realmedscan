# MEDSCAN Project Structure

## Complete File List

### Backend Files
```
backend/
├── screening/
│   ├── encore.service.ts          # Service definition
│   ├── types.ts                   # TypeScript interfaces
│   ├── db.ts                      # Database configuration
│   ├── process.ts                 # Screening processing logic
│   ├── history.ts                 # History API endpoints
│   └── migrations/
│       └── 1_create_screening_table.up.sql
```

### Frontend Files
```
frontend/
├── App.tsx                        # Main application component
└── pages/
    ├── HomePage.tsx               # Landing page
    ├── ScreeningModePage.tsx      # Mode selection
    ├── PatientFormPage.tsx        # Patient data form
    ├── CameraPage.tsx             # Camera capture
    ├── ResultsPage.tsx            # Results display
    └── HistoryPage.tsx            # History with filters
```

### Documentation Files
```
├── README.md                      # Main documentation
├── project-structure.md           # This file
└── setup.sh                      # Setup script
```

## File Descriptions

### Backend

#### `encore.service.ts`
- Service definition for Encore.ts
- Exports the screening service

#### `types.ts`
- TypeScript interfaces for the application
- Defines ScreeningType, PatientData, ScreeningRequest, ScreeningResult

#### `db.ts`
- Database configuration using Encore.ts SQLDatabase
- Sets up migrations path

#### `process.ts`
- Main screening processing endpoint
- Mock AI analysis implementation
- Saves results to database

#### `history.ts`
- History retrieval endpoint
- Returns paginated screening results

#### `migrations/1_create_screening_table.up.sql`
- Database schema for screening results
- Creates screening_results table

### Frontend

#### `App.tsx`
- Main React application component
- Sets up routing with React Router
- Includes Toaster for notifications

#### `pages/HomePage.tsx`
- Landing page with hero section
- Feature showcase
- Navigation to screening modes

#### `pages/ScreeningModePage.tsx`
- Mode selection interface
- Three screening types with descriptions
- Visual selection with radio buttons

#### `pages/PatientFormPage.tsx`
- Patient data input form
- Validation for required fields
- Navigation to camera page

#### `pages/CameraPage.tsx`
- Camera interface for image capture
- Real-time video preview
- Image processing and API calls

#### `pages/ResultsPage.tsx`
- Results display with confidence scores
- Medical recommendations
- Download and navigation options

#### `pages/HistoryPage.tsx`
- History listing with search and filters
- Statistics dashboard
- Export functionality

## Key Features by File

### Camera Integration
- **File**: `CameraPage.tsx`
- Real-time camera access
- Image capture and preview
- Error handling for camera permissions

### AI Processing
- **File**: `process.ts`
- Mock AI analysis with realistic results
- Confidence scoring
- Medical recommendations

### Data Persistence
- **Files**: `db.ts`, `history.ts`, migrations
- PostgreSQL database integration
- Structured data storage
- Query optimization

### User Interface
- **Files**: All frontend pages
- Modern, medical-grade design
- Responsive layout
- Accessibility features

### Navigation Flow
- **File**: `App.tsx`
- React Router setup
- State management between pages
- Error boundaries

## Dependencies

### Backend Dependencies (Auto-installed)
- `encore.dev/api` - API definitions
- `encore.dev/storage/sqldb` - Database
- `encore.dev/service` - Service definition

### Frontend Dependencies (Auto-installed)
- `react` - UI framework
- `react-router-dom` - Navigation
- `@/components/ui/*` - shadcn/ui components
- `lucide-react` - Icons

## Environment Setup

### Development
1. All dependencies auto-installed in Leap
2. Database auto-provisioned
3. Hot reload enabled

### Production
1. Encore Cloud deployment
2. Managed PostgreSQL
3. CDN for frontend assets

## Security Considerations

### Data Privacy
- Patient data encrypted at rest
- Secure API endpoints
- No image storage (processed in memory)

### Access Control
- Input validation on all forms
- SQL injection prevention
- XSS protection

## Performance Optimizations

### Frontend
- Code splitting by route
- Image optimization
- Lazy loading components

### Backend
- Database indexing
- Query optimization
- Connection pooling

## Testing Strategy

### Unit Tests
- Component testing with React Testing Library
- API endpoint testing
- Database query testing

### Integration Tests
- End-to-end user flows
- Camera functionality testing
- API integration testing

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Frontend build optimized
- [ ] Security headers configured
- [ ] Performance monitoring enabled
- [ ] Error tracking setup
- [ ] Backup strategy implemented

---

This structure provides a scalable foundation for the MEDSCAN medical screening platform.
