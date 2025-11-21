# NCH Community Project

## Description
The NCH Community project is a web application built with Next.js that facilitates user registration and document submission through a multi-step form. The application is designed to be scalable and maintainable, with a clear separation of components and types.

## Project Structure
```
nch-community
├── app
│   └── page.tsx                # Entry point of the application, manages form steps and renders section components.
├── components
│   ├── common
│   │   ├── Button.tsx          # Reusable button component.
│   │   ├── Input.tsx           # Reusable input field component.
│   │   └── Label.tsx           # Reusable label component for input fields.
│   ├── forms
│   │   └── ProgressSteps.tsx    # Component that displays the progress of the form steps.
│   └── sections
│       ├── BasicInformation.tsx # Component for capturing basic user information.
│       ├── DocumentUpload.tsx   # Component for uploading required documents.
│       ├── GuaranteeAndPayment.tsx # Component for handling guarantee and payment information.
│       └── OfferSelection.tsx    # Component for selecting an offer.
├── types
│   └── formData.ts              # Type definitions for form data structure.
├── package.json                  # npm configuration file listing dependencies and scripts.
├── tsconfig.json                 # TypeScript configuration file specifying compiler options.
└── README.md                     # Documentation for the project.
```

## Getting Started
To get started with the NCH Community project, follow these steps:

1. **Clone the repository**
   ```
   git clone <repository-url>
   cd nch-community
   ```

2. **Install dependencies**
   ```
   npm install
   ```

3. **Run the application**
   ```
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.