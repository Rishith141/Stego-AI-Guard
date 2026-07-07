# StegoAI-Guard

StegoAI-Guard is a secure web-based application designed to protect sensitive information by combining cryptography, steganography, and lightweight machine learning techniques. 

The system encrypts secret messages using Advanced Encryption Standard (AES) and conceals the encrypted data within digital images using Least Significant Bit (LSB) steganography, ensuring confidentiality and imperceptibility. 

## Key Features

- **AES Encryption**: Securely encrypt secret text before hiding it.
- **LSB Steganography**: Conceal encrypted data within images with minimal visual impact.
- **ML-Based Prediction**: Integration of machine learning to estimate the maximum safe data-hiding capacity of an image without noticeable quality degradation.
- **Steganalysis Prevention**: Prevents over-embedding that may expose hidden data.
- **Client-Side Processing**: All operations happen in the browser for maximum privacy.

## Project Objectives

1. To securely hide confidential information within digital images using AES encryption and LSB steganography.
2. To integrate a machine learning module that predicts the optimal data-hiding capacity of an image while maintaining visual quality.
3. To develop a user-friendly web application that enhances data security and minimizes the risk of steganalysis detection.

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/ "Node.js")
- [npm](https://www.npmjs.com/ "npm")

### Installation

1. Navigate to the project folder:
   ```bash
   cd stego-ai-guard
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

### Running

To start the development server:
```bash
npm run dev
```

Your app should now be running on [localhost:4200](http://localhost:4200/).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
