# 🛠️ SkillForge - Skill Manager

A complete CRUD application built with Angular and Jest to manage your professional skills in a smart and organized way.

![Logo do SkillForge](./src/app/assets/img/SkillForge.png)

## 🚀 Features

- ✅ **Full CRUD**: Create, read, update, and delete skills
- 🔍 **Advanced Filters**: Search by name, category, and proficiency level
- 📊 **Dashboard with Stats**: Overview of your skills
- 💾 **Local Persistence**: Data saved in localStorage
- 🎨 **Modern Design**: Responsive and intuitive interface
- 🧪 **Unit Testing**: Full coverage with Jest
- ⚡ **Performance**: Lazy loading and optimizations

## 🏗️ Technologies Used

- **Angular 19** – Main framework
- **TypeScript** – Programming language
- **Jest** – Testing framework
- **RxJS** – Reactive programming
- **CSS3** – Modern styling
- **Font Awesome** – Icons

## 📋 Data Model

```typescript
interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'DevOps' | 'Soft Skill';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  createdAt: Date;
  updatedAt: Date;
}
```

## 🎯 Available Categories

- **Frontend**: Angular, React, Vue.js, TypeScript...
- **Backend**: Node.js, Python, Java, C#...
- **DevOps**: Docker, Kubernetes, AWS, CI/CD...
- **Soft Skills**: Communication, Leadership, Teamwork...

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/mrhugohenrique/skillforge.git

# Enter the directory
cd skillforge

# Install dependencies
npm install

# Run in development mode
npm start

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 🧪 Tests

This project has full unit test coverage:

- **SkillService**: CRUD, filters, and persistence tests
- **SkillFormComponent**: Form validation and events
- **SkillListComponent**: Rendering and interactions
- **SkillFiltersComponent**: Filtering and searching
- **DashboardComponent**: Component integration

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── skill-form/          # Skill form
│   │   ├── skill-list/          # Skill list
│   │   └── skill-filters/       # Search filters
│   ├── pages/
│   │   └── dashboard/           # Main page
│   ├── services/
│   │   └── skill.service.ts     # Data service
│   └── models/
│       └── skill.ts             # Interfaces and types
├── styles.css                   # Global styles
└── main.ts                      # App bootstrap
```


### Components
- Cards with soft shadows  
- Buttons with hover effects  
- Forms with visual validation  
- Colored badges by category  
- Transition animations  

## 📊 Detailed Features

### Dashboard
- Real-time statistics
- Counters by category
- Skills overview

### Filters
- Case-insensitive name search
- Category filter
- Proficiency level filter
- Multi-filter combination

### Form
- Real-time validation
- Required fields
- Visual error feedback
- Loading states

### List
- Responsive table
- Inline actions (edit/delete)
- Deletion confirmation
- Custom empty state

## 🔧 Jest Configuration

```javascript
module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testMatch: ['**/+(*.)+(spec).+(ts)'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.spec.ts',
    '!src/main.ts'
  ]
};
```

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.

## 👨‍💻 Author

**Hugo Henrique**  
- GitHub: [@mrhugohenrique](https://github.com/mrhugohenrique)  
- LinkedIn: [Hugo Henrique](https://www.linkedin.com/in/mrhugohenrique/)  

---