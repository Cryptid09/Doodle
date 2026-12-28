import type { StopArt as Kind } from '../../data/content';
import { hatchOval } from './hatch';
import { Ink } from './Ink';

const ART = {
  case: (
    <>
      <Ink w={2.2} d={hatchOval(204, 264, 154, 15, 8)} />
      <Ink fill="sun" d="M62 74L70 56L142 52L154 68L322 62L330 246L72 256Z" />
      <Ink fill="paper" d="M92 38L292 30L300 214L100 222Z" />
      <Ink w={3.4} d="M130 128L176 82M130 128L180 166M190 80L242 100M194 168L244 146M250 108L252 138" />
      <Ink w={3.4} fill="ember" d="M122 114C132 114 138 120 138 128C138 138 130 144 122 144C112 144 106 136 106 128C106 120 112 114 122 114Z" />
      <Ink w={3.4} fill="paper" d="M184 66C192 66 198 72 198 78C198 88 192 92 184 92C176 92 170 86 170 78C170 72 176 66 184 66ZM186 154C194 154 200 160 200 168C200 176 194 182 186 182C178 182 172 176 172 168C172 160 178 154 186 154Z" />
      <Ink w={3.4} fill="paper" d="M250 86C258 86 264 92 264 98C264 106 258 112 250 112C242 112 236 106 236 98C236 92 242 86 250 86Z" />
      <Ink w={3.4} fill="ink" d="M254 134C262 134 268 140 268 146C268 154 262 160 254 160C246 160 240 154 240 146C240 140 246 134 254 134Z" />
      <Ink w={3} d="M112 54L166 52M112 200L190 197" />
      <Ink fill="ember" d="M306 212L294 266L312 254L324 270L332 216ZM330 216L342 270L352 254L370 262L352 208Z" />
      <Ink fill="sun" d="M330 144L342 154L358 150L364 166L378 174L372 190L376 206L360 212L350 226L334 220L318 226L308 212L292 206L296 190L290 174L304 166L310 150L322 154Z" />
      <Ink w={3.4} fill="paper" d="M334 162C348 162 358 172 358 186C358 200 348 210 334 210C320 210 310 200 310 186C310 172 320 162 334 162Z" />
      <Ink w={4} d="M322 186L331 196L347 176" />
    </>
  ),
  papers: (
    <>
      <Ink w={2.2} d={hatchOval(200, 262, 150, 16, 8)} />
      <Ink fill="paper" d="M92 74L232 54L258 232L116 252Z" />
      <Ink fill="paper" d="M126 50L268 60L256 242L112 232Z" />
      <Ink w={3} d="M146 80L236 86M144 100L200 104M142 152L238 159M141 170L238 177M140 188L196 192" />
      <Ink w={3} d="M146 118L166 119L165 138L145 137Z" />
      <Ink w={4} d="M148 126L154 134L172 112" />
      <Ink fill="sun" d="M246 128L352 142L342 214L236 200Z" />
      <Ink w={3} fill="paper" d="M256 146L288 150L283 190L251 186Z" />
      <Ink w={3} d="M270 156C278 157 277 170 269 169C262 168 263 155 270 156ZM256 186C258 172 280 174 282 189M302 158L336 162M300 172L334 176M298 186L320 189" />
      <Ink fill="paper" d="M58 204C70 190 96 192 104 208L100 228L52 226Z" />
      <Ink fill="ink" d="M68 196C72 176 64 168 70 158C78 150 92 154 94 166C96 176 88 182 92 196Z" />
      <Ink w={5} d="M48 236L108 238" />
    </>
  ),
  notes: (
    <>
      <Ink w={2.2} d={hatchOval(200, 262, 150, 16, 8)} />
      <Ink fill="paper" d="M200 92C166 70 112 66 66 80L70 236C114 224 166 228 202 250C238 226 290 222 334 234L336 78C290 64 236 68 200 92Z" />
      <Ink w={4} d="M200 92L202 250" />
      <Ink w={3} d="M90 108C120 102 150 106 178 116M91 130C120 124 150 128 178 138M92 152C114 148 134 149 152 154" />
      <Ink w={10} stroke="var(--sun)" d="M226 124C250 114 280 112 308 114" />
      <Ink w={3} d="M226 124C250 114 280 112 308 114M226 146C250 136 280 134 308 136" />
      <Ink w={3} fill="sun" d="M250 164L250 204L286 182Z" />
      <Ink w={3} d="M92 180L108 180L108 196L92 196ZM118 188L152 190M92 206L108 206L108 220L92 220ZM118 214L146 216M94 186L100 193L112 176" />
      <Ink fill="sun" d="M300 60L350 14L364 28L316 76L294 82Z" />
      <Ink w={3} d="M300 60L316 76M340 24L354 38" />
    </>
  ),
  forge: (
    <>
      <Ink w={2.2} d={hatchOval(200, 262, 150, 16, 8)} />
      <Ink fill="ink" d="M96 122L300 118C318 120 336 116 352 106C352 138 326 158 286 164C264 172 254 188 262 210L288 226L290 254L126 256L126 228L154 212C160 190 152 172 132 164C108 160 96 148 96 122Z" />
      <Ink w={3} reverse d="M112 134L286 131M168 186C172 196 172 206 166 216M140 240L230 239" />
      <Ink fill="sun" d="M150 92L232 90L234 116L150 117Z" />
      <Ink w={3} d="M172 92L172 116M192 91L192 116M212 91L213 116" />
      <g className="hammer">
        <Ink fill="paper" d="M250 72L336 18L344 30L260 86Z" />
        <Ink fill="paper" d="M212 60L246 38L278 88L244 110Z" />
        <Ink w={3} d="M224 62L248 98" />
      </g>
      <Ink w={4} d="M130 84L116 68M146 72L140 50M112 100L92 94M170 70L172 54" />
    </>
  ),
  trace: (
    <>
      <Ink w={2.2} d={hatchOval(210, 262, 150, 16, 8)} />
      <Ink w={3.4} d="M88 90L160 60M88 98L150 158M182 62L268 88M172 166L262 104M164 178L112 222M178 176L236 218" />
      <Ink fill="paper" d="M72 74C86 74 94 84 94 96C94 108 84 116 72 116C60 116 50 108 50 96C50 84 60 74 72 74Z" />
      <Ink fill="paper" d="M172 38C186 38 192 48 192 58C192 70 182 78 172 78C160 78 152 68 152 58C152 46 160 38 172 38Z" />
      <Ink fill="paper" d="M164 146C178 146 186 156 186 168C186 180 176 188 164 188C152 188 144 178 144 168C144 156 152 146 164 146Z" />
      <Ink fill="paper" d="M100 212C112 212 118 222 118 230C118 242 110 248 100 248C90 248 82 240 82 230C82 220 90 212 100 212Z" />
      <Ink w={3.4} fill="ink" d="M238 212C246 212 250 218 250 224C250 230 244 236 238 236C230 236 226 230 226 224C226 218 230 212 238 212Z" />
      <Ink w={3} d="M72 84L72 108M64 90C70 84 82 88 78 96C84 100 78 108 66 104M172 46L163 59L172 70L181 59ZM100 220L100 240" />
      <Ink fill="paper" d="M276 44C314 44 338 72 338 104C338 138 310 164 276 164C242 164 216 136 216 104C216 70 242 44 276 44Z" />
      <Ink fill="sun" d="M278 78C294 78 304 90 304 104C304 120 292 130 278 130C262 130 252 118 252 104C252 88 264 78 278 78Z" />
      <Ink w={3.4} d="M278 88L278 120M268 96C274 90 290 92 286 102C292 108 286 116 270 113M234 84C240 72 250 64 262 60" />
      <Ink fill="ink" d="M318 146L332 134L376 188C382 198 370 210 360 202Z" />
    </>
  ),
  road: (
    <>
      <Ink fill="paper" d="M158 96L240 96L352 264L40 264Z" />
      <Ink w={5} d="M198 106L198 118M197 134L196 152M195 230L194 256" />
      <Ink fill="ink" d="M160 192C170 178 200 174 222 180C246 184 250 200 232 210C208 220 176 218 162 208C156 204 156 198 160 192Z" />
      <Ink w={3} reverse d="M174 196C188 188 212 188 228 194" />
      <Ink w={3} d="M158 206L138 214L130 208M244 202L262 212L276 206M210 218L216 230" />
      <Ink w={4} stroke="var(--ember)" d="M140 184L140 168L160 168M244 168L264 168L264 184M264 214L264 230L244 230M160 230L140 230L140 214" />
      <Ink fill="sun" d="M248 30L340 22L346 82L254 90Z" />
      <Ink w={3.4} fill="paper" d="M288 38C304 36 312 46 312 56C312 68 302 74 290 74C278 74 270 66 270 56C270 46 278 38 288 38Z" />
      <Ink fill="ink" w={3} d="M290 49C298 49 298 63 290 63C282 63 282 49 290 49Z" />
      <Ink w={3} d="M322 36L332 35M322 44L332 43M260 90L261 98M274 89L275 97M288 88L289 96M302 87L303 95M316 85L317 93M330 84L331 92" />
      <Ink w={2.4} strokeDasharray="2 9" d="M262 92L148 164M308 92L258 164" />
    </>
  ),
} satisfies Record<Kind, unknown>;

export function StopArt({ kind }: { kind: Kind }) {
  return (
    <svg className="drawing stop-art" viewBox="30 0 360 290" aria-hidden="true">
      {ART[kind]}
    </svg>
  );
}

/** A small tent for each job. Current roles have the lights on and a fire going. */
export function JobCamp({ current }: { current?: boolean }) {
  return (
    <svg className="drawing job-camp" viewBox="0 0 130 90" aria-hidden="true">
      <Ink w={3.4} fill={current ? 'sun' : 'paper'} d="M12 78L50 18L90 78Z" />
      <Ink w={3} fill={current ? 'ink' : 'paper'} d="M50 22L38 78L64 78Z" />
      <Ink w={3.4} d="M44 10L50 18L57 10M4 78L126 78" />
      {current ? (
        <Ink w={3} fill="ember" d="M108 76C96 76 94 64 101 56C103 61 106 61 107 54C116 60 122 76 108 76Z" />
      ) : (
        <Ink w={3} d="M100 76L118 70M100 70L118 76" />
      )}
    </svg>
  );
}

export function Backpack() {
  return (
    <svg className="drawing backpack" viewBox="0 0 400 460" aria-hidden="true">
      <Ink w={2.2} d={hatchOval(205, 432, 170, 18, 8)} />
      {/* Rolled mat */}
      <Ink fill="paper" d="M84 62L316 54C340 54 342 96 318 98L86 106C60 106 60 64 84 62Z" />
      <Ink w={3} d="M84 62C102 64 102 104 86 106M84 74C92 76 92 92 85 94M130 61L132 104M270 56L272 99" />
      {/* Body */}
      <Ink fill="sun" d="M102 150C98 116 130 102 200 102C270 102 304 114 302 150L318 408C318 424 306 432 290 432L112 434C96 434 86 426 86 410Z" />
      <Ink fill="paper" d="M92 128C110 98 292 96 310 126C318 168 306 214 292 222C240 236 160 236 110 224C96 212 86 168 92 128Z" />
      <Ink w={3} d="M108 206C160 218 240 218 296 204" />
      <Ink fill="paper" w={4} d="M150 196L166 196L168 262L150 262ZM236 194L252 194L254 260L236 260Z" />
      <Ink fill="ink" w={3} d="M146 240L172 240L172 252L146 252ZM232 238L258 238L258 250L232 250Z" />
      <Ink fill="paper" d="M124 292L282 290L288 404L120 406Z" />
      <Ink w={3} d="M124 318L284 316M196 316L198 338L208 338L208 316" />
      <Ink w={4} fill="paper" d="M84 280C62 282 52 300 54 330L58 396C60 410 72 416 88 412M314 276C338 280 346 298 344 328L344 394C342 408 332 412 318 410" />
      {/* Laptop, wrench and mug hanging out */}
      <Ink w={5} d="M330 292L362 318" />
      <Ink w={4} fill="paper" d="M352 316L390 316L386 358L356 358ZM352 326C338 324 338 348 354 346" />
      <Ink w={4} fill="paper" d="M64 300L48 216C32 210 26 190 36 176L44 194L56 192L58 172C74 180 76 202 64 212L80 298Z" />
      <Ink w={4} d="M178 52C178 24 224 24 224 50" />
      <Ink w={3} d="M136 136L146 150M150 130L160 144M256 128L250 144" />
    </svg>
  );
}

export function ContactGuide({ note }: { note?: string }) {
  return (
    <div className="contact-guide">
      {note && <p className="guide-note" aria-hidden="true">{note}</p>}
      <svg className="drawing guide-svg" viewBox="0 0 250 220" aria-hidden="true">
        <g className="guide-body">
          {/* Back right arm pointing up-right toward the contact links */}
          <g className="guide-arm guide-arm-right">
            <Ink w={5.8} d="M158 184C180 182 194 162 205 141" />
            <Ink w={3} fill="ink" d="M198 147C208 153 215 142 206 134Z" />
            <Ink w={5.5} d="M204 140L222 119" />
          </g>

          {/* Rounded doodle body with open bottom */}
          <Ink
            w={6.2}
            fill="paper"
            d="M48 214C48 154 60 104 104 88C136 76 176 88 196 114C208 130 204 144 184 148C168 152 152 152 142 152C156 174 166 194 174 214"
          />

          {/* Gentle mouth line */}
          <Ink w={5.2} d="M114 145C136 149 162 151 184 148" />

          {/* Peaceful closed eyes */}
          <Ink w={4.4} d="M138 133C142 140 150 140 154 133M162 134C166 141 174 141 178 134" />

          {/* Front left arm overlapping body, pointing up-right */}
          <g className="guide-arm guide-arm-left">
            <Ink w={5.8} d="M94 188L140 68" />
            <Ink w={3} fill="ink" d="M133 83C144 87 149 75 139 68Z" />
            <Ink w={5.5} d="M139 70L152 46" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function NightCamp() {
  return (
    <svg className="drawing footer-art" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Ink w={3.4} d="M-200 240L160 110L240 150L420 60L640 190L760 130L900 200L1060 90L1400 240" />
      <Ink w={2.4} d="M420 60L404 104L430 98L424 134M1060 90L1046 128L1070 122M160 110L150 138L170 134" />
      <Ink w={4.5} d="M-200 240C200 234 600 246 1400 240" />
      <Ink fill="sun" d="M560 238L620 140L690 238Z" />
      <Ink fill="ink" w={3} d="M620 146L600 238L644 238Z" />
      <Ink w={4} d="M612 128L620 140L630 128" />
    </svg>
  );
}
