# .github Folder Structure & Copilot Configuration

This project includes a complete `.github/` folder that contains all GitHub Copilot instructions and configurations.

## 📂 Folder Structure

```
.github/
├── copilot-instructions.md          # Main Copilot configuration file
├── instructions/                     # Development guidelines
│   ├── a11y.instructions.md         # Accessibility (WCAG 2.2 AA)
│   ├── code-review.instructions.md  # Code review standards
│   ├── reactjs.instructions.md      # React best practices
│   └── prompt.instructions.md       # Prompt creation guidelines
├── agents/                           # Custom Copilot agents
│   ├── code-reviewer.agent.md       # Code review agent
│   ├── debug.agent.md               # Debugging assistant
│   └── planner.agent.md             # Planning and architecture
├── design-system/                    # Design guidelines
│   ├── base.md                      # Base design principles
│   └── common-components.md         # Reusable component patterns
└── prompts/                          # Pre-built prompt templates
    ├── 01-react-tw-vite-setup.prompt.md        # Initial setup
    ├── 02-reusable-component.prompt.md         # Component creation
    ├── 03-figma-to-code.prompt.md              # Design to code
    ├── 04-Image-code.prompt.md                 # Image-based generation
    ├── 05-json-driven-form-page.prompt.md      # Form generation
    ├── 06-unit-testing.prompt.md               # Test creation
    ├── 07-code-quality.prompt.md               # Quality review
    ├── 08-git-commit-messages.prompt.md        # Commit helpers
    ├── 09-react-security-review.prompt.md      # Security audit
    ├── 10-code-e-validation.prompt.md          # Validation
    ├── 11-review-and-refactor.prompt.md        # Refactoring
    ├── 12-react-hook-form.prompt.md            # Form handling
    ├── 13-api-communication.prompt.md          # API integration
    └── 14-optimization-and-performance.prompt.md # Performance
```

## 🎯 Copilot Configuration Files

### 1. `copilot-instructions.md`
The main configuration file that tells GitHub Copilot how to behave in this project.

**Key settings:**
- Code style and formatting preferences
- Testing requirements
- Documentation standards
- Security considerations
- Performance guidelines

### 2. `.copilot-workspace.json` (in project root)
Workspace configuration that links Copilot to the instructions:

```json
{
  "instructions": ".github/copilot-instructions.md",
  "rules": {
    "accessibility": ".github/instructions/a11y.instructions.md",
    "codeReview": ".github/instructions/code-review.instructions.md",
    "react": ".github/instructions/reactjs.instructions.md"
  }
}
```

## 📋 Instruction Files

### `a11y.instructions.md`
**Accessibility Guidelines** - WCAG 2.2 Level AA Compliance

Covers:
- Keyboard navigation
- Screen reader support
- Color contrast requirements
- ARIA attributes
- Form accessibility
- Component patterns

### `code-review.instructions.md`
**Code Review Standards**

Covers:
- Code quality metrics
- Performance considerations
- Security best practices
- Testing requirements
- Documentation standards

### `reactjs.instructions.md`
**React Development Best Practices**

Covers:
- Component structure
- Hooks usage
- Props typing
- State management
- Performance optimization
- Testing patterns

### `prompt.instructions.md`
**Prompt Writing Guidelines**

Covers:
- Prompt structure
- Best practices
- Examples
- Common patterns

## 🤖 Custom Agents

### Code Reviewer Agent (`agents/code-reviewer.agent.md`)
Specialized agent for:
- Code quality review
- Bug detection
- Performance analysis
- Best practices checking

**Usage:**
```
/code-review
```

### Debug Agent (`agents/debug.agent.md`)
Specialized agent for:
- Debugging issues
- Error tracking
- Performance profiling
- Root cause analysis

**Usage:**
```
/debug
```

### Planner Agent (`agents/planner.agent.md`)
Specialized agent for:
- Architecture planning
- Feature design
- Refactoring planning
- Project structure

**Usage:**
```
/planner
```

## 📚 Pre-built Prompts

The `prompts/` folder contains ready-to-use prompt templates:

| Prompt | Purpose |
|--------|---------|
| `01-react-tw-vite-setup` | Setup React + Vite + Tailwind |
| `02-reusable-component` | Create reusable components |
| `03-figma-to-code` | Convert designs to code |
| `04-Image-code` | Generate code from images |
| `05-json-driven-form-page` | Create forms from JSON |
| `06-unit-testing` | Write unit tests |
| `07-code-quality` | Improve code quality |
| `08-git-commit-messages` | Write better commits |
| `09-react-security-review` | Security audit |
| `10-code-e-validation` | Validation patterns |
| `11-review-and-refactor` | Refactor code |
| `12-react-hook-form` | Form handling setup |
| `13-api-communication` | API integration |
| `14-optimization-and-performance` | Performance tuning |

## 🎨 Design System

### `design-system/base.md`
Foundation design principles:
- Color palette
- Typography
- Spacing system
- Component hierarchy
- Interaction patterns

### `design-system/common-components.md`
Reusable component patterns:
- Buttons
- Forms
- Cards
- Navigation
- Layouts
- Dialogs/Modals

## 🚀 How Copilot Uses These Files

1. **When you ask Copilot to code:**
   - It checks `copilot-instructions.md` for style preferences
   - Applies `a11y.instructions.md` for accessibility
   - Follows `reactjs.instructions.md` for React patterns

2. **When you request code review:**
   - Uses `code-review.instructions.md` standards
   - References design system patterns
   - Checks against project conventions

3. **When you create components:**
   - Uses `design-system/common-components.md` patterns
   - Applies accessibility standards
   - Follows React best practices

4. **When you use prompts:**
   - Loads relevant template from `prompts/` folder
   - Applies project-specific guidelines
   - Maintains consistency

## ✨ Key Benefits

✅ **Consistency** - All code follows same standards  
✅ **Quality** - Built-in best practices  
✅ **Accessibility** - WCAG 2.2 AA compliance  
✅ **Performance** - Optimized patterns  
✅ **Security** - Security best practices  
✅ **Maintainability** - Clear code style  

## 📖 Using These Instructions

### For New Components
Reference `design-system/common-components.md` for patterns.

### For Code Review
Check against `code-review.instructions.md`.

### For Accessibility
Verify against `a11y.instructions.md`.

### For Prompts
Create based on `prompt.instructions.md`.

### For React Code
Follow `reactjs.instructions.md` patterns.

## 🔄 Updating Instructions

To update Copilot's behavior:

1. Edit the relevant instruction file in `.github/instructions/`
2. Changes take effect immediately
3. Copilot will follow new guidelines in next session

## 📌 Important Notes

- These instructions are **specific to this project**
- They are **not** shared globally
- They **complement** GitHub Copilot's defaults
- They ensure **project consistency**

## 🎯 Next Steps

1. Review `copilot-instructions.md` to understand project standards
2. Check `instructions/` for detailed guidelines
3. Use prompts from `prompts/` folder for common tasks
4. Reference `design-system/` when creating components
5. Run code through agents for review and debugging

---

**This project is fully configured for GitHub Copilot!** 🤖✨
