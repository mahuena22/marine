import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { sendEmail } from "../client/src/lib/sendgrid";

const contactFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  company: z.string().optional(),
  email: z.string().email("Adresse email invalide"),
  phone: z.string().optional(),
  agency: z.string().optional(),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
  rgpdConsent: z.boolean().refine(val => val === true, "Vous devez accepter la politique de confidentialité")
});

const newsletterSchema = z.object({
  email: z.string().email("Adresse email invalide")
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      const sendGridApiKey = process.env.SENDGRID_API_KEY;
      const fromEmail = process.env.SENDGRID_FROM_EMAIL || "contact@comatra.example";
      const toEmail = process.env.CONTACT_EMAIL || "contact@comatra.example";
      
      if (!sendGridApiKey) {
        return res.status(500).json({ 
          message: "Configuration email manquante. Veuillez contacter l'administrateur." 
        });
      }

      // Determine recipient based on selected agency
      let recipientEmail = toEmail;
      if (validatedData.agency) {
        const agencyEmails: Record<string, string> = {
          cotonou: process.env.COTONOU_EMAIL || "cotonou@comatra.example",
          abidjan: process.env.ABIDJAN_EMAIL || "abidjan@comatra.example",
          lome: process.env.LOME_EMAIL || "lome@comatra.example"
        };
        recipientEmail = agencyEmails[validatedData.agency] || toEmail;
      }

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #01356d 0%, #016ca5 50%, #0396c7 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🐟 COMATRA FISH MARINE</h1>
            <p style="color: #90e0ef; margin: 10px 0 0 0;">Nouvelle demande de contact</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #01356d; margin-bottom: 20px;">Détails du contact</h2>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #666; font-weight: bold;">Nom:</td>
                  <td style="padding: 8px 0; color: #333;">${validatedData.name}</td>
                </tr>
                ${validatedData.company ? `
                <tr>
                  <td style="padding: 8px 0; color: #666; font-weight: bold;">Société:</td>
                  <td style="padding: 8px 0; color: #333;">${validatedData.company}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 8px 0; color: #666; font-weight: bold;">Email:</td>
                  <td style="padding: 8px 0; color: #333;">${validatedData.email}</td>
                </tr>
                ${validatedData.phone ? `
                <tr>
                  <td style="padding: 8px 0; color: #666; font-weight: bold;">Téléphone:</td>
                  <td style="padding: 8px 0; color: #333;">${validatedData.phone}</td>
                </tr>
                ` : ''}
                ${validatedData.agency ? `
                <tr>
                  <td style="padding: 8px 0; color: #666; font-weight: bold;">Agence:</td>
                  <td style="padding: 8px 0; color: #333;">${validatedData.agency.charAt(0).toUpperCase() + validatedData.agency.slice(1)}</td>
                </tr>
                ` : ''}
              </table>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px;">
              <h3 style="color: #01356d; margin-top: 0;">Message:</h3>
              <p style="color: #333; line-height: 1.6; margin-bottom: 0;">${validatedData.message}</p>
            </div>
          </div>
          
          <div style="background: #01356d; padding: 20px; text-align: center;">
            <p style="color: #90e0ef; margin: 0; font-size: 12px;">
              © 2024 COMATRA FISH MARINE - Pêche Durable & Aquaculture Innovante
            </p>
          </div>
        </div>
      `;

      const emailText = `
        Nouvelle demande de contact - COMATRA FISH MARINE
        
        Nom: ${validatedData.name}
        ${validatedData.company ? `Société: ${validatedData.company}` : ''}
        Email: ${validatedData.email}
        ${validatedData.phone ? `Téléphone: ${validatedData.phone}` : ''}
        ${validatedData.agency ? `Agence: ${validatedData.agency}` : ''}
        
        Message:
        ${validatedData.message}
      `;

      const success = await sendEmail(sendGridApiKey, {
        to: recipientEmail,
        from: fromEmail,
        subject: `Nouvelle demande de contact - ${validatedData.name}`,
        text: emailText,
        html: emailHtml
      });

      if (success) {
        res.json({ 
          message: "Message envoyé avec succès. Nous vous répondrons dans les plus brefs délais." 
        });
      } else {
        res.status(500).json({ 
          message: "Erreur lors de l'envoi du message. Veuillez réessayer ou nous contacter directement." 
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Données invalides", 
          errors: error.errors 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          message: "Erreur interne du serveur. Veuillez réessayer plus tard." 
        });
      }
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = newsletterSchema.parse(req.body);
      
      const sendGridApiKey = process.env.SENDGRID_API_KEY;
      const fromEmail = process.env.SENDGRID_FROM_EMAIL || "contact@comatra.example";
      const toEmail = process.env.NEWSLETTER_EMAIL || "newsletter@comatra.example";
      
      if (!sendGridApiKey) {
        return res.status(500).json({ 
          message: "Configuration email manquante. Veuillez contacter l'administrateur." 
        });
      }

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #01356d 0%, #016ca5 50%, #0396c7 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🐟 COMATRA FISH MARINE</h1>
            <p style="color: #90e0ef; margin: 10px 0 0 0;">Nouvel abonnement newsletter</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <p style="color: #333; font-size: 16px; margin-bottom: 20px;">
              Nouvelle inscription à la newsletter:
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px;">
              <p style="color: #01356d; font-weight: bold; margin: 0;">
                Email: ${validatedData.email}
              </p>
            </div>
          </div>
          
          <div style="background: #01356d; padding: 20px; text-align: center;">
            <p style="color: #90e0ef; margin: 0; font-size: 12px;">
              © 2024 COMATRA FISH MARINE - Pêche Durable & Aquaculture Innovante
            </p>
          </div>
        </div>
      `;

      const success = await sendEmail(sendGridApiKey, {
        to: toEmail,
        from: fromEmail,
        subject: `Nouvel abonnement newsletter - ${validatedData.email}`,
        text: `Nouvel abonnement newsletter: ${validatedData.email}`,
        html: emailHtml
      });

      if (success) {
        res.json({ 
          message: "Abonnement réussi ! Vous recevrez bientôt nos actualités." 
        });
      } else {
        res.status(500).json({ 
          message: "Erreur lors de l'abonnement. Veuillez réessayer." 
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Adresse email invalide", 
          errors: error.errors 
        });
      } else {
        console.error("Newsletter subscription error:", error);
        res.status(500).json({ 
          message: "Erreur interne du serveur. Veuillez réessayer plus tard." 
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
