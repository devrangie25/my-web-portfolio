import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, rgb, type PDFFont, type PDFPage, StandardFonts } from 'pdf-lib'
import { experiences } from '../app/data/experiences'
import { profile } from '../app/data/profile'
import { projects } from '../app/data/projects'
import { skillCategories } from '../app/data/skills'
import { socialLinks } from '../app/data/social'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outputPath = join(root, 'public/files/sample-cv.pdf')

const palette = {
  accent: rgb(0.98, 0.57, 0.24),
  ink: rgb(0.1, 0.1, 0.13),
  muted: rgb(0.42, 0.42, 0.48),
  line: rgb(0.88, 0.86, 0.82),
  header: rgb(0.06, 0.06, 0.08),
  paper: rgb(1, 1, 1),
}

const marginX = 48
const pageWidth = 595
const pageHeight = 842
const contentWidth = pageWidth - marginX * 2

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (font.widthOfTextAtSize(next, size) <= maxWidth) {
      current = next
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

class CvRenderer {
  private y = pageHeight - marginX
  private page: PDFPage
  private pages: PDFPage[] = []
  private readonly regular: PDFFont
  private readonly bold: PDFFont

  constructor(
    private readonly doc: PDFDocument,
    fontRegular: PDFFont,
    fontBold: PDFFont,
  ) {
    this.regular = fontRegular
    this.bold = fontBold
    this.page = doc.addPage([pageWidth, pageHeight])
    this.pages.push(this.page)
  }

  private ensureSpace(height: number) {
    if (this.y - height < marginX) {
      this.page = this.doc.addPage([pageWidth, pageHeight])
      this.pages.push(this.page)
      this.y = pageHeight - marginX
    }
  }

  private drawLine() {
    this.ensureSpace(12)
    this.page.drawLine({
      start: { x: marginX, y: this.y },
      end: { x: pageWidth - marginX, y: this.y },
      thickness: 0.75,
      color: palette.line,
    })
    this.y -= 16
  }

  drawHeader() {
    this.page.drawRectangle({
      x: 0,
      y: pageHeight - 118,
      width: pageWidth,
      height: 118,
      color: palette.header,
    })
    this.page.drawRectangle({
      x: 0,
      y: pageHeight - 122,
      width: pageWidth,
      height: 4,
      color: palette.accent,
    })

    this.page.drawText(profile.name, {
      x: marginX,
      y: pageHeight - 52,
      size: 26,
      font: this.bold,
      color: palette.paper,
    })
    this.page.drawText(profile.role, {
      x: marginX,
      y: pageHeight - 76,
      size: 12,
      font: this.regular,
      color: rgb(0.85, 0.85, 0.88),
    })
    this.page.drawText(profile.tagline, {
      x: marginX,
      y: pageHeight - 94,
      size: 10,
      font: this.regular,
      color: palette.accent,
    })

    const contact = [
      profile.email,
      profile.location,
      profile.availability,
    ].join('  ·  ')
    const contactLines = wrapText(contact, this.regular, 9, contentWidth - 120)
    let contactY = pageHeight - 52
    for (const line of contactLines) {
      this.page.drawText(line, {
        x: pageWidth - marginX - this.regular.widthOfTextAtSize(line, 9),
        y: contactY,
        size: 9,
        font: this.regular,
        color: rgb(0.75, 0.75, 0.78),
      })
      contactY -= 12
    }

    this.y = pageHeight - 142
  }

  sectionTitle(title: string) {
    this.ensureSpace(28)
    this.page.drawRectangle({
      x: marginX,
      y: this.y - 10,
      width: 3,
      height: 16,
      color: palette.accent,
    })
    this.page.drawText(title.toUpperCase(), {
      x: marginX + 10,
      y: this.y - 6,
      size: 9,
      font: this.bold,
      color: palette.ink,
    })
    this.y -= 28
  }

  paragraph(text: string, size = 10, color = palette.muted) {
    const lines = wrapText(text, this.regular, size, contentWidth)
    this.ensureSpace(lines.length * (size + 5) + 4)
    for (const line of lines) {
      this.page.drawText(line, { x: marginX, y: this.y, size, font: this.regular, color })
      this.y -= size + 5
    }
    this.y -= 6
  }

  bulletList(items: string[]) {
    for (const item of items) {
      const lines = wrapText(item, this.regular, 9.5, contentWidth - 14)
      this.ensureSpace(lines.length * 14 + 2)
      for (let i = 0; i < lines.length; i++) {
        if (i === 0) {
          this.page.drawText('•', {
            x: marginX,
            y: this.y,
            size: 10,
            font: this.bold,
            color: palette.accent,
          })
        }
        this.page.drawText(lines[i], {
          x: marginX + 12,
          y: this.y,
          size: 9.5,
          font: this.regular,
          color: palette.muted,
        })
        this.y -= 14
      }
    }
    this.y -= 4
  }

  experienceBlock() {
    for (const job of experiences) {
      this.ensureSpace(72)
      this.page.drawText(job.role, {
        x: marginX,
        y: this.y,
        size: 11,
        font: this.bold,
        color: palette.ink,
      })
      const periodWidth = this.regular.widthOfTextAtSize(job.period, 9)
      this.page.drawText(job.period, {
        x: pageWidth - marginX - periodWidth,
        y: this.y,
        size: 9,
        font: this.regular,
        color: palette.muted,
      })
      this.y -= 14
      this.page.drawText(job.company, {
        x: marginX,
        y: this.y,
        size: 9.5,
        font: this.bold,
        color: palette.accent,
      })
      this.y -= 14
      this.paragraph(job.description, 9.5, palette.muted)
      const tech = job.technologies.join(' · ')
      this.page.drawText(tech, {
        x: marginX,
        y: this.y,
        size: 8.5,
        font: this.regular,
        color: palette.muted,
      })
      this.y -= 20
    }
  }

  skillsBlock() {
    for (const category of skillCategories) {
      this.ensureSpace(28)
      this.page.drawText(category.title, {
        x: marginX,
        y: this.y,
        size: 9.5,
        font: this.bold,
        color: palette.ink,
      })
      this.y -= 14
      const names = category.skills.map((s) => s.name).join('  ·  ')
      this.paragraph(names, 9, palette.muted)
    }
  }

  projectsBlock() {
    const featured = projects.filter((p) => p.featured)
    for (const project of featured) {
      this.ensureSpace(48)
      this.page.drawText(project.title, {
        x: marginX,
        y: this.y,
        size: 10.5,
        font: this.bold,
        color: palette.ink,
      })
      this.y -= 14
      this.paragraph(project.description, 9, palette.muted)
      const tech = project.technologies.join(' · ')
      this.page.drawText(tech, {
        x: marginX,
        y: this.y,
        size: 8.5,
        font: this.regular,
        color: palette.muted,
      })
      this.y -= 18
    }
  }

  footerNote() {
    this.drawLine()
    const note =
      'Sample CV aligned with portfolio dummy content — replace with your own details in app/data/ and regenerate via npm run generate:cv.'
    this.paragraph(note, 8, palette.muted)
    const links = socialLinks
      .filter((l) => l.label !== 'Email')
      .map((l) => `${l.label}: ${l.href}`)
      .join('  ·  ')
    this.paragraph(links, 8, palette.muted)
  }
}

async function main() {
  const doc = await PDFDocument.create()
  doc.setTitle(`${profile.name} — CV (Sample)`)
  doc.setAuthor(profile.name)
  doc.setSubject('Sample curriculum vitae')

  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)

  const cv = new CvRenderer(doc, regular, bold)
  cv.drawHeader()

  cv.sectionTitle('Profile')
  cv.paragraph(profile.longBio)

  cv.sectionTitle('Core strengths')
  cv.bulletList(profile.strengths)

  cv.sectionTitle('Experience')
  cv.experienceBlock()

  cv.sectionTitle('Skills')
  cv.skillsBlock()

  cv.sectionTitle('Selected projects')
  cv.projectsBlock()

  cv.footerNote()

  const pdfBytes = await doc.save()
  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, pdfBytes)
  console.log(`Wrote ${outputPath} (${pdfBytes.length} bytes)`)
}

main().catch((error: unknown) => {
  console.error(error)
  process.exit(1)
})