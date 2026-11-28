import { IncomingForm } from 'formidable';
import nodemailer from 'nodemailer';
import fs from 'fs';

export const config = {
    api: { bodyParser: false } // Required for formidable to handle file uploads
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const form = new IncomingForm();

    form.parse(req, async (err, fields, files) => {
        if (err) return res.status(500).json({ error: 'Form parsing failed' });

        try {
            console.log("My email is - ", process.env.EMAIL_USER)
            console.log("My password is - ", process.env.EMAIL_PASS?.slice(0,5))
            // 1. Setup Email Transporter using your Gmail
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });

            // 2. Determine which form was submitted (scrap, career, bulk, accidental)
            const formType = (Array.isArray(fields.formType) ? fields.formType[0] : fields.formType) || 'scrap';
            const name = (Array.isArray(fields.name) ? fields.name[0] : fields.name) || (Array.isArray(fields.contactName) ? fields.contactName[0] : fields.contactName) || 'Customer';
            const pageSource = (Array.isArray(fields.pageSource) ? fields.pageSource[0] : fields.pageSource) || 'Website';

            let subject = `New Scrap Lead: ${name} (${pageSource})`;
            if (formType === 'career') {
                subject = `New Job Application: ${name}`;
            } else if (formType === 'bulk') {
                const company = (Array.isArray(fields.companyName) ? fields.companyName[0] : fields.companyName) || 'Company';
                subject = `[B2B FLEET ENQUIRY] ${company} - ${name}`;
            } else if (formType === 'accidental') {
                subject = `[ACCIDENTAL CAR LEAD] ${name} - ${fields.makeModel || 'Vehicle'}`;
            }

            let mailOptions = {
                from: process.env.EMAIL_USER,
                to: "info@3rautomobile.com", // Sends email to yourself
                subject: subject,
            };

            // 3. Format the email content based on the form
            if (formType === 'career') {
                mailOptions.text = `
                    New Career Application:
                    Name: ${fields.name}
                    Email: ${fields.email}
                    Phone: ${fields.phone}
                    Position: ${fields.position}
                `;
                if (files.resume) {
                    const file = Array.isArray(files.resume) ? files.resume[0] : files.resume;
                    if (file && file.size > 0) {
                        mailOptions.attachments = [{
                            filename: file.originalFilename || 'resume.pdf',
                            content: fs.createReadStream(file.filepath)
                        }];
                    }
                }
            } else if (formType === 'bulk') {
                mailOptions.text = `
                    New B2B Bulk Vehicle Scrapping Enquiry:
                    ----------------------------------------
                    Source Page: ${pageSource}
                    Company / Organization: ${fields.companyName}
                    Business Type: ${fields.businessType || 'N/A'}
                    Contact Person: ${fields.contactName || fields.name}
                    Designation: ${fields.designation || 'N/A'}
                    Phone: ${fields.phone}
                    Official Email: ${fields.email || 'N/A'}
                    Estimated Vehicle Count: ${fields.vehicleCount}
                    Vehicle Category / Fleet Types: ${fields.vehicleCategory || fields.vehicleType}
                    Pickup / Yard Location: ${fields.pickupLocation || fields.pincode}
                    Remarks / Requirements: ${fields.notes || 'None'}
                `;
            } else if (formType === 'accidental') {
                mailOptions.text = `
                    New Accidental / Total Loss Car Scrapping Request:
                    --------------------------------------------------
                    Source Page: ${pageSource}
                    Owner / Contact Name: ${fields.name}
                    Phone Number: ${fields.phone}
                    Vehicle Make & Model: ${fields.makeModel}
                    Manufacturing Year: ${fields.modelYear}
                    Accidental Condition: ${fields.vehicleCondition}
                    Does Car Roll Freely? ${fields.rollsFreely || 'Not specified'}
                    Steering / Key Status: ${fields.steeringStatus || 'Not specified'}
                    Pickup Location / Pincode: ${fields.pincode || fields.pickupLocation}
                    Damage Description: ${fields.damageDescription || 'N/A'}
                `;
                // Attach vehicle damage photos if uploaded
                if (files.photos) {
                    const photoFiles = Array.isArray(files.photos) ? files.photos : [files.photos];
                    mailOptions.attachments = photoFiles.filter(f => f && f.size > 0).map((f, i) => ({
                        filename: f.originalFilename || `damage-photo-${i + 1}.jpg`,
                        content: fs.createReadStream(f.filepath)
                    }));
                }
            } else {
                mailOptions.text = `
                    New Scrap Quote Request:
                    -------------------------
                    Source Page: ${pageSource}
                    Name: ${fields.name}
                    Phone: ${fields.phone}
                    Vehicle Category: ${fields.vehicleType}
                    Make & Model: ${fields.makeModel}
                    Model Year: ${fields.modelYear}
                    Vehicle Condition / Status: ${fields.vehicleCondition}
                    Pickup PIN Code / City: ${fields.pincode}
                    Additional Notes: ${fields.notes || 'None'}
                `;
                // Attach vehicle photo if uploaded
                if (files.photos) {
                    const photoFiles = Array.isArray(files.photos) ? files.photos : [files.photos];
                    mailOptions.attachments = photoFiles.filter(f => f && f.size > 0).map((f, i) => ({
                        filename: f.originalFilename || `vehicle-photo-${i + 1}.jpg`,
                        content: fs.createReadStream(f.filepath)
                    }));
                }
            }

            // 4. Send the email
            await transporter.sendMail(mailOptions);
            res.status(200).json({ success: true, message: 'Sent successfully' });

        } catch (error) {
            console.error("Email error:", error);
            res.status(500).json({ error: 'Failed to send email' });
        }
    });
}