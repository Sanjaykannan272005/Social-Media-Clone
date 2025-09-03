# SYSTEM STUDY

## 3.1 EXISTING SYSTEM

Many existing social media platforms used by individuals and organizations rely on traditional centralized architectures that prioritize user engagement and data collection over privacy and security. These systems primarily focus on content sharing and social interaction through centralized servers where user data, messages, and media are stored in formats accessible to service providers. While popular platforms such as Facebook, Twitter, Instagram, and LinkedIn provide extensive social networking capabilities and user-friendly interfaces, they lack comprehensive end-to-end encryption and privacy-focused architecture. Enterprise social platforms like Yammer and Workplace offer additional collaboration features but still maintain server-side access to user communications and personal data.

Overall, these systems do not provide a fully secure, privacy-focused solution that guarantees complete user control over personal information, social interactions, and sensitive communications throughout the entire social networking experience while maintaining the real-time features and engagement capabilities users expect from modern platforms.

### 3.1.2 DRAWBACKS OF EXISTING SYSTEM

• **Limited Privacy Architecture**: Existing systems store user data, messages, and media on centralized servers without comprehensive encryption, allowing service providers to access personal information and potentially share it with third parties or advertisers.

• **Compromised Data Sovereignty**: There is often poor user control over personal data due to server-side data management and analytics collection, leading to potential privacy breaches and unauthorized profiling of user behavior.

• **Lack of End-to-End Encryption**: Existing systems rarely provide true end-to-end encryption for private messages and sensitive communications, which restricts data privacy and security in personal interactions.

• **No Granular Privacy Controls**: Many platforms do not offer comprehensive privacy settings with user blocking, private accounts, follow request management, and detailed content visibility controls, reducing user autonomy over social interactions.

• **Data Mining and Advertising**: Most platforms rely on extensive data collection for targeted advertising and user profiling, compromising user privacy and creating potential security vulnerabilities.

• **Limited Real-time Security**: Existing systems often lack secure real-time communication protocols that protect user interactions from interception and unauthorized monitoring.

## 3.2 PROPOSED SYSTEM

The proposed system is a comprehensive web-based social media platform built with modern technologies including Node.js, Express.js, PostgreSQL, and Socket.io to provide a privacy-focused alternative to traditional social networking services. It implements robust security measures including bcrypt password hashing, AES encryption for sensitive communications, and session-based authentication to protect user data, posts, and private messages. The system offers secure user registration and profile management, real-time messaging capabilities, multimedia content sharing, and sophisticated social interaction features.

Key features include privacy-focused architecture where user data remains protected through industry-standard encryption, comprehensive user relationship management with blocking and privacy controls, real-time communication through Socket.io with secure message delivery, and scalable cloud database integration. The platform enhances user privacy, data security, and social connectivity while ensuring complete protection of personal information through an intuitive and responsive web interface that supports modern social media interactions.

### 3.2.1 ADVANTAGES OF PROPOSED SYSTEM

• **Enhanced Security Architecture**: Client-side and server-side encryption ensures complete protection of user data, messages, and sensitive communications throughout the platform.

• **Privacy-Focused Design**: Comprehensive privacy controls including user blocking, private accounts, and follow request systems give users complete control over their social interactions.

• **Real-time Secure Communication**: Socket.io integration provides instant messaging with secure delivery confirmations, typing indicators, and encrypted message transmission.

• **Scalable Database Architecture**: PostgreSQL with optimized queries and cloud integration ensures reliable performance and data integrity for growing user bases.

• **Comprehensive User Management**: Advanced authentication system with session security, password hashing, and user relationship management provides robust account protection.

• **Modern Technology Stack**: Built with current web technologies ensuring maintainability, scalability, and future-proof development practices.

• **Responsive Design**: Cross-platform compatibility supports multiple devices and screen sizes for optimal user experience across all platforms.

• **Open Source Flexibility**: Self-hosted deployment options provide organizations with complete control over their social networking infrastructure and data governance.