    <template>
      <q-page padding>
        <div class="text-h4 q-mb-md">
          Version Control + Docker Demo (Quasar)
        </div>

        <q-card class="q-mb-md">
          <q-card-section>
            <div class="text-h6">Git Workflow (ตัวอย่างขั้นตอนทำงาน)</div>
            <q-list bordered separator class="q-mt-sm">
              <q-item v-for="(step, index) in gitSteps" :key="index">
                <q-item-section avatar>
                  <q-badge>{{ index + 1 }}</q-badge>
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ step.title }}</q-item-label>
                  <q-item-label caption>{{ step.detail }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>

        <q-card class="q-mb-md">
          <q-card-section>
            <div class="text-h6">Docker Concepts (สรุปสั้น ๆ)</div>
            <q-list bordered separator class="q-mt-sm">
              <q-item v-for="(item, index) in dockerItems" :key="index">
                <q-item-section>
                  <q-item-label>{{ item.title }}</q-item-label>
                  <q-item-label caption>{{ item.detail }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>

        <q-card class="q-mb-md">
          <q-card-section>
            <div class="text-h6">Docker Quick Reference</div>
            <q-list bordered separator class="q-mt-sm">
              <q-item v-for="(cmd, index) in dockerCommands" :key="index">
                <q-item-section>
                  <q-item-label class="text-weight-bold text-primary">
                    <code>{{ cmd.command }}</code>
                  </q-item-label>
                  <q-item-label caption>{{ cmd.description }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>

        <q-card>
          <q-card-section>
            <div class="text-h6">ข้อมูลจาก Express API</div>
            <q-spinner v-if="loading" color="primary" size="2em" aria-label="กำลังโหลด" class="q-mt-sm" />
            <q-banner v-else-if="apiError" class="bg-red-1 text-red-9 q-mt-sm" role="alert">
              {{ apiError }}
            </q-banner>
            <q-list v-else-if="apiData" bordered separator class="q-mt-sm">
              <q-item v-for="(item, key) in apiData" :key="key">
                <q-item-section>
                  <q-item-label>{{ item.title }}</q-item-label>
                  <q-item-label caption>{{ item.detail }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
            <q-btn
              class="q-mt-md"
              color="primary"
              label="โหลดข้อมูลใหม่"
              :disable="loading"
              @click="fetchData"
            />
          </q-card-section>
        </q-card>
      </q-page>
    </template>

    <script setup>
    import { onMounted, ref } from 'vue'
    import axios from 'axios'

    const gitSteps = [
      { title: 'แก้โค้ด Quasar ใน src/', detail: 'เพิ่มหน้า / component ใหม่ เช่น IndexPage.vue' },
      { title: 'ตรวจสอบสถานะไฟล์', detail: 'ใช้คำสั่ง git status ดูว่าไฟล์ไหนเปลี่ยนแปลงบ้าง' },
      { title: 'เพิ่มไฟล์เข้า staging', detail: 'ใช้คำสั่ง git add .' },
      { title: 'สร้าง commit', detail: 'เช่น feat: add Git workflow demo page' },
      { title: 'push ขึ้น GitHub', detail: 'ใช้ git push -u origin feature/quasar-demo แล้วเปิด Pull Request' },
    ]

    const dockerItems = [
      { title: 'Image', detail: 'แพ็กเกจที่มีไฟล์และการตั้งค่าที่ใช้สร้าง container' },
      { title: 'Container', detail: 'อินสแตนซ์ที่สร้างจาก image เช่น container ที่รัน Nginx' },
      { title: 'Volume', detail: 'เก็บข้อมูลให้คงอยู่แยกจากวงจรชีวิตของ container' },
      { title: 'Network', detail: 'ให้บริการใน Docker ติดต่อกันได้' },
    ]

    const dockerCommands = [
      { command: 'docker images', description: 'แสดงรายการ Docker Image ทั้งหมดที่จัดเก็บอยู่ในเครื่องพร้อมขนาดและ Tag' },
      { command: 'docker logs -f my-quasar-frontend-container', description: 'ติดตามดูบันทึกการทำงาน (Log) แบบเรียลไทม์ของ Container ที่ระบุ' },
      { command: 'docker exec -it my-quasar-frontend-container sh', description: 'เปิด Shell เข้าไปตรวจสอบไฟล์หรือแก้ปัญหาภายใน Container ที่กำลังรันอยู่' },
      { command: 'docker stop my-quasar-frontend-container && docker rm my-quasar-frontend-container', description: 'สั่งหยุดการทำงานและลบ Container เป้าหมายออกจากระบบเพื่อคืนทรัพยากร' },
      { command: 'docker system prune -f', description: 'ลบ Container ที่หยุดทำงานแล้ว Network ที่ไม่ได้ใช้ และ Image ที่ไม่มี Tag เพื่อเคลียร์พื้นที่' },
    ]

    const apiData = ref(null)
    const loading = ref(false)
    const apiError = ref('')

    async function fetchData() {
      loading.value = true
      apiError.value = ''
      try {
        const { data } = await axios.get('/api/demo', { timeout: 5000 })
        apiData.value = data
      } catch {
        apiError.value = 'โหลดข้อมูลจาก Express API ไม่สำเร็จ ลองกดโหลดข้อมูลใหม่'
      } finally {
        loading.value = false
      }
    }

    onMounted(fetchData)
    </script>